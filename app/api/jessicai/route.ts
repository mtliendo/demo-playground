import { createHmac, randomUUID } from "node:crypto";
import { Client, type ClientSessionState } from "eve/client";
import { z } from "zod";
import { formats, guide } from "@/lib/advice";
import { briefSchema, resultSchema } from "@/lib/jessicai-schema";
import { extractReplyPreview, type JessicaiFinal, type JessicaiStreamEvent } from "@/lib/jessicai-stream";
import { pages, reserveTurn, sameOrigin } from "@/lib/usage-store";
import { approvedCommand, extractDate, sourcePaths, validDate } from "@/lib/plan";
import catalog from "@/agent/lib/catalog.json";

const sources = new Map(catalog.map((entry) => [entry.path, entry]));
const paths = Array.from(sources.keys());

export const maxDuration = 60;
const requestData = z.object({
  question: z.string().trim().min(1).max(1200),
  today: z.string().refine(validDate),
  brief: briefSchema,
  session: z.string().max(2048).optional(),
});
const validBrief = (value: z.infer<typeof briefSchema>) =>
  (!value.date || validDate(value.date)) &&
  /^\d{0,5}$/.test(value.people) &&
  (!value.format || formats().some((f) => f.slug === value.format));

export async function POST(req: Request) {
  if (!sameOrigin(req) || req.headers.get("content-type") !== "application/json")
    return new Response(null, { status: 403 });
  if (Number(req.headers.get("content-length")) > 12000) return new Response(null, { status: 413 });
  const input = requestData.safeParse(await req.json().catch(() => null));
  if (!input.success || !validBrief(input.data.brief)) return new Response(null, { status: 400 });
  const { question, brief: current, today, session } = input.data;
  const fallbackPayload = (notice?: string): JessicaiFinal => ({
    ...guide(question, current, today),
    question,
    mode: "Playbook",
    notice,
    session,
  });
  const fallback = (notice?: string) => Response.json(fallbackPayload(notice));
  const secret = process.env.JESSICAI_SECRET;
  const baseUrl = process.env.JESSICAI_URL;
  if (!secret || secret.length < 32 || !baseUrl) return fallback();
  if (!/^https:\/\//.test(baseUrl) && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/?$/.test(baseUrl))
    return fallback();
  const sign = (value: string) => createHmac("sha256", secret).update(value).digest("hex");
  const saved = session?.split(".");
  let previous: { owner: string; state: ClientSessionState; loaded?: string[] } | undefined;
  if (saved) {
    if (sign("session:" + saved[0]) !== saved[1]) return new Response(null, { status: 400 });
    previous = JSON.parse(Buffer.from(saved[0], "base64url").toString());
  }
  try {
    if (!(await reserveTurn(req)))
      return fallback("Eve has reached its daily limit. Using the playbook guide.");
  } catch (error) {
    console.warn("JessicAI unavailable", "quota", error instanceof Error ? error.name : "unknown");
    return fallback("Eve is temporarily unavailable. Using the playbook guide.");
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let stage = "session";
      const send = (event: JessicaiStreamEvent) => {
        if (req.signal.aborted) return;
        controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      };
      try {
        const owner = previous?.owner ?? randomUUID();
        const client = new Client({ baseUrl, auth: { bearer: owner + "." + sign(owner) } });
        const signal = AbortSignal.any([req.signal, AbortSignal.timeout(45000)]);
        // Already supplied pages stay in Eve's session. Don't pay to submit the same
        // playbook on every follow-up. The tool can always read any page again.
        const loaded = sourcePaths(question, current, paths);
        const message = JSON.stringify({
          today,
          dateHint: extractDate(question, today),
          current,
          sources: loaded.filter((path) => !previous?.loaded?.includes(path)).map((path) => sources.get(path)),
          formats: formats().map((f) => f.slug),
          question,
        });
        const resumed = previous && client.sessions.attach(previous.state.sessionId, previous.state);
        const { session: handle, delivery } = resumed
          ? { session: resumed, delivery: await resumed.send(message, { signal }) }
          : await client.sessions.create({ message, signal });

        stage = "response";
        let replyCallId: string | null = null;
        let rawInput = "";
        let lastSent = "";
        let pendingReply: { callId: string; input: unknown } | null = null;
        let settledReply: unknown;
        let turnFailed: string | null = null;

        for await (const event of delivery.stream({ signal })) {
          if (event.type === "call.input") {
            if (event.data.name === "reply") {
              replyCallId = event.data.callId;
              rawInput = "";
              lastSent = "";
            }
            if (event.data.callId === replyCallId) {
              rawInput += event.data.delta;
              const preview = extractReplyPreview(rawInput);
              if (preview.answer || preview.block) {
                const serialized = JSON.stringify(preview);
                if (serialized !== lastSent) {
                  lastSent = serialized;
                  send({ type: "preview", ...preview });
                }
              }
            }
          } else if (event.type === "call.requested") {
            if (event.data.capability.name === "toolbox" && !event.data.inputError) {
              const requested = (event.data.input as { paths?: unknown } | undefined)?.paths;
              if (Array.isArray(requested)) {
                const valid = requested.filter(
                  (p): p is string => typeof p === "string" && pages.has(p) && sources.has(p),
                );
                if (valid.length) send({ type: "reading", paths: valid });
              }
            } else if (event.data.capability.name === "reply") {
              if (event.data.inputError) {
                replyCallId = null;
                rawInput = "";
                lastSent = "";
                pendingReply = null;
                send({ type: "reset" });
              } else {
                pendingReply = { callId: event.data.callId, input: event.data.input };
              }
            }
          } else if (event.type === "call.settled") {
            if (pendingReply && event.data.callId === pendingReply.callId) {
              if (event.data.outcome === "completed") {
                settledReply = pendingReply.input;
              } else {
                replyCallId = null;
                rawInput = "";
                lastSent = "";
                pendingReply = null;
                send({ type: "reset" });
              }
            }
          } else if (event.type === "turn.settled") {
            if (event.data.outcome !== "completed") turnFailed = event.data.outcome;
          } else if (event.type === "session.ended") {
            if (event.data.outcome === "failed") turnFailed = "failed";
          }
        }

        if (turnFailed || settledReply === undefined) {
          stage = turnFailed ?? "empty";
          throw Error();
        }

        stage = "validation";
        const reply = resultSchema.parse(settledReply);
        if (!validBrief(reply.brief)) throw Error();
        const cited = [...new Set(reply.paths)].filter((path) => pages.has(path) && sources.has(path));
        if (reply.block?.kind === "command") {
          const installs = cited.flatMap((path) => {
            const entry = sources.get(path);
            if (!path.startsWith("/skills/") || !entry || !("install" in entry) || !entry.install) return [];
            return Object.values(entry.install);
          });
          if (!approvedCommand(reply.block, installs)) {
            reply.block = null;
            reply.answer = "Open the skill’s installation instructions to confirm the command for your editor.";
            if (!installs.length) cited.push("/skills");
          } else if (reply.answer.includes(reply.block.items[0].detail)) {
            reply.answer = "Run this command in your terminal.";
          }
        }
        const encoded = Buffer.from(JSON.stringify({ owner, state: handle.state, loaded })).toString("base64url");
        send({
          type: "done",
          ...reply,
          question,
          paths: cited,
          mode: "Eve",
          session: encoded + "." + sign("session:" + encoded),
        });
      } catch (error) {
        if (!req.signal.aborted) {
          console.warn("JessicAI unavailable", stage, error instanceof Error ? error.name : "unknown");
          send({
            type: "done",
            ...fallbackPayload("Eve is temporarily unavailable. Using the playbook guide."),
          });
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
