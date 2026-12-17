import { defineAgent } from "eve";
import { gateway, wrapLanguageModel } from "ai";

export default defineAgent({
  model: wrapLanguageModel({
    model: gateway(process.env.JESSICAI_MODEL || "anthropic/claude-sonnet-5.5"),
    middleware: {
      specificationVersion: "v4",
      // Structured Eve turns deliver via the reply tool. Free text here costs a retry
      // and is never displayed. Keep both lookup and reply tools available.
      async transformParams({ params }) {
        if (!params.tools?.some((tool) => tool.name === "reply")) return params;
        if (params.toolChoice && params.toolChoice.type !== "auto") return params;
        return { ...params, toolChoice: { type: "required" } };
      },
    },
  }),
  modelContextWindowTokens: Number(process.env.JESSICAI_CONTEXT_TOKENS || 1_000_000),
  reasoning: "low",
  defaultTools: false,
  limits: {
    sessionTimeoutMs: 2 * 60 * 60 * 1000,
    sessionUsage: ({ window }) =>
      window.outputTokens > 20000 || window.inputTokens - window.cacheReadTokens > 180000,
  },
});
