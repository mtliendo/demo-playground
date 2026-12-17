import { defineTool } from "eve/tools";
import { resultSchema } from "../../lib/jessicai-schema";

export default defineTool({
  description:
    "Deliver the final structured answer to the user. Call exactly once per turn once you have the facts.",
  inputSchema: resultSchema,
  endsTurn: true,
  execute: () => ({ ok: true }),
});
