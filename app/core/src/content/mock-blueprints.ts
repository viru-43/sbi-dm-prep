import { z } from "zod";
import { throwIfIssues, zodIssues } from "./errors.ts";
import { CONTENT_PATHS } from "./paths.ts";
import { parseJson } from "./text.ts";

/** Light schema: the item and serving schemas are what the app needs from this file today. */
export const mockBlueprintsSchema = z.looseObject({
  version: z.literal("1.1.1"),
  blueprints: z.array(z.looseObject({})).min(1),
  item_schema: z.looseObject({
    required: z.array(z.string()).min(1),
    properties: z.record(z.string(), z.looseObject({})),
    allOf: z.array(z.unknown()),
  }),
  assessment_serving_schema: z.looseObject({}),
});

export type MockBlueprints = z.infer<typeof mockBlueprintsSchema>;

export function parseMockBlueprints(text: string, path: string = CONTENT_PATHS.mockBlueprints): MockBlueprints {
  const parsed = mockBlueprintsSchema.safeParse(parseJson(text, path));
  if (!parsed.success) throwIfIssues(zodIssues(parsed.error, path));
  return parsed.data as MockBlueprints;
}
