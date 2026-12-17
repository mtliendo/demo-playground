import type { Brief, ReplyBlock, Task, Turn } from "./plan";

export type JessicaiFinal = Turn & {
  brief: Brief;
  extra: Task[];
  session?: string;
};

export type ReplyPreview = {
  answer: string;
  block: ReplyBlock | null;
};

export type JessicaiStreamEvent =
  | { type: "reading"; paths: string[] }
  | { type: "preview"; answer: string; block: ReplyBlock | null }
  | { type: "reset" }
  | ({ type: "done" } & JessicaiFinal);

const STREAMABLE_BLOCK_KINDS = new Set<ReplyBlock["kind"]>(["agenda", "steps", "budget", "draft"]);

function skipWhitespace(raw: string, pos: number): number {
  while (pos < raw.length && /\s/.test(raw[pos])) pos++;
  return pos;
}

// Decodes a JSON string starting at the opening quote. If the string is
// truncated mid-stream, returns all complete decoded characters so far
// (holding back incomplete escape sequences) and `complete: false`.
function readPartialString(raw: string, start: number): { value: string; next: number; complete: boolean } {
  let i = start + 1;
  let out = "";
  while (i < raw.length) {
    const ch = raw[i];
    if (ch === '"') return { value: out, next: i + 1, complete: true };
    if (ch === "\\") {
      if (i + 1 >= raw.length) return { value: out, next: raw.length, complete: false };
      const esc = raw[i + 1];
      if (esc === "u") {
        if (i + 6 > raw.length) return { value: out, next: raw.length, complete: false };
        const hex = raw.slice(i + 2, i + 6);
        if (/^[0-9a-fA-F]{4}$/.test(hex)) {
          const code = parseInt(hex, 16);
          // Wait for a trailing low surrogate before emitting a high surrogate.
          if (code >= 0xd800 && code <= 0xdbff) {
            if (i + 12 > raw.length) return { value: out, next: raw.length, complete: false };
            const lowHex = raw.slice(i + 8, i + 12);
            if (raw.slice(i + 6, i + 8) === "\\u" && /^[0-9a-fA-F]{4}$/.test(lowHex)) {
              out += String.fromCharCode(code, parseInt(lowHex, 16));
              i += 12;
              continue;
            }
          }
          out += String.fromCharCode(code);
          i += 6;
          continue;
        }
        out += esc;
        i += 2;
        continue;
      }
      const escapes: Record<string, string> = {
        '"': '"',
        "\\": "\\",
        "/": "/",
        b: "\b",
        f: "\f",
        n: "\n",
        r: "\r",
        t: "\t",
      };
      out += escapes[esc] ?? esc;
      i += 2;
      continue;
    }
    out += ch;
    i++;
  }
  return { value: out, next: raw.length, complete: false };
}

function skipValue(raw: string, pos: number): number {
  pos = skipWhitespace(raw, pos);
  if (pos >= raw.length) return raw.length;
  const ch = raw[pos];
  if (ch === '"') return readPartialString(raw, pos).next;
  if (ch === "{" || ch === "[") {
    const close = ch === "{" ? "}" : "]";
    let depth = 1;
    let i = pos + 1;
    while (i < raw.length && depth > 0) {
      if (raw[i] === '"') {
        i = readPartialString(raw, i).next;
        continue;
      }
      if (raw[i] === ch) depth++;
      else if (raw[i] === close) depth--;
      i++;
    }
    return i;
  }
  while (pos < raw.length && !/[,}\]\s]/.test(raw[pos])) pos++;
  return pos;
}

function readPartialObjectFields(raw: string, start: number): { fields: Map<string, { value: string; rawStart: number }>; next: number } {
  const fields = new Map<string, { value: string; rawStart: number }>();
  let i = skipWhitespace(raw, start);
  if (raw[i] !== "{") return { fields, next: i };
  i++;
  while (i < raw.length) {
    i = skipWhitespace(raw, i);
    if (i >= raw.length || raw[i] === "}") return { fields, next: Math.min(i + 1, raw.length) };
    if (raw[i] === ",") {
      i++;
      continue;
    }
    if (raw[i] !== '"') return { fields, next: raw.length };
    const key = readPartialString(raw, i);
    if (!key.complete) return { fields, next: raw.length };
    i = skipWhitespace(raw, key.next);
    if (raw[i] !== ":") return { fields, next: raw.length };
    i = skipWhitespace(raw, i + 1);
    if (i >= raw.length) return { fields, next: raw.length };
    const rawStart = i;
    if (raw[i] === '"') {
      const val = readPartialString(raw, i);
      fields.set(key.value, { value: val.value, rawStart });
      i = val.next;
      if (!val.complete) return { fields, next: raw.length };
    } else {
      fields.set(key.value, { value: "", rawStart });
      i = skipValue(raw, i);
    }
  }
  return { fields, next: i };
}

function extractPartialBlock(raw: string, start: number): ReplyBlock | null {
  const i = skipWhitespace(raw, start);
  if (raw[i] !== "{") return null;
  const { fields } = readPartialObjectFields(raw, i);
  const kind = fields.get("kind")?.value as ReplyBlock["kind"] | undefined;
  // Never stream `command` blocks before server-side approvedCommand() validation.
  if (!kind || !STREAMABLE_BLOCK_KINDS.has(kind)) return null;
  const title = (fields.get("title")?.value ?? "").trim();
  if (!title) return null;
  const itemsField = fields.get("items");
  const items: ReplyBlock["items"] = [];
  if (itemsField && raw[itemsField.rawStart] === "[") {
    let pos = itemsField.rawStart + 1;
    while (pos < raw.length) {
      pos = skipWhitespace(raw, pos);
      if (pos >= raw.length || raw[pos] === "]") break;
      if (raw[pos] === ",") {
        pos++;
        continue;
      }
      if (raw[pos] !== "{") break;
      const item = readPartialObjectFields(raw, pos);
      const label = item.fields.get("label")?.value ?? "";
      const detail = item.fields.get("detail")?.value ?? "";
      if (detail.trim() || label.trim()) items.push({ label, detail });
      pos = item.next;
    }
  }
  if (!items.length) return null;
  return { kind, title, items };
}

/**
 * Extracts a live preview of `answer` and non-command `block` from an
 * incomplete JSON string streamed by the Eve `reply` tool.
 */
export function extractReplyPreview(raw: string): ReplyPreview {
  const start = skipWhitespace(raw, 0);
  if (raw[start] !== "{") return { answer: "", block: null };
  const { fields } = readPartialObjectFields(raw, start);
  const answer = (fields.get("answer")?.value ?? "").trimStart();
  const blockField = fields.get("block");
  const block = blockField ? extractPartialBlock(raw, blockField.rawStart) : null;
  return { answer, block };
}

/**
 * Parses complete NDJSON lines from a chunked text buffer, returning parsed
 * events and any trailing incomplete line to carry into the next chunk.
 */
export function parseNdjsonChunk(buffer: string): { events: JessicaiStreamEvent[]; rest: string } {
  const lines = buffer.split("\n");
  const rest = lines.pop() ?? "";
  const events: JessicaiStreamEvent[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    events.push(JSON.parse(trimmed) as JessicaiStreamEvent);
  }
  return { events, rest };
}
