import { z } from "zod";

export const briefSchema = z.object({
  format: z.string().max(80),
  date: z.string().max(10),
  people: z.string().max(5),
  city: z.string().max(80),
});

export const resultSchema = z.object({
  answer: z
    .string()
    .trim()
    .min(1)
    .max(1500)
    .describe("One or two short sentences. Do not repeat block items. Plain text only."),
  block: z
    .object({
      kind: z.enum(["agenda", "steps", "budget", "draft", "command"]),
      title: z.string().trim().min(1).max(80),
      items: z
        .array(
          z.object({
            label: z.string().max(70),
            detail: z.string().trim().min(1).max(1200),
          }),
        )
        .min(1)
        .max(10),
    })
    .nullable()
    .describe(
      "Null for a simple answer. Otherwise display a schedule, action list, cost breakdown, message or install command.",
    ),
  brief: briefSchema.describe(
    "All four strings. Preserve prior values. Use empty string for missing. Date YYYY-MM-DD. People as digits. Format is the playbook slug.",
  ),
  paths: z.array(z.string()).max(5).describe("Relevant canonical Toolbox resource paths only."),
  extra: z
    .array(
      z.object({
        offset: z.number().int().min(-365).max(60),
        task: z.string().max(220),
        owner: z.string().max(60),
      }),
    )
    .max(4)
    .describe("New event-specific tasks only when planning. For advice and resource questions return []."),
});

export type JessicaiOutput = z.infer<typeof resultSchema>;
