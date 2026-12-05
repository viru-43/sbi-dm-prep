import { describe, expect, it } from "vitest";
import { checkItemSchemaDrift, CONTENT_PATHS } from "../src/index.ts";
import { decoder, readRealContent } from "./helpers.ts";

const files = await readRealContent();
const itemSchema = JSON.parse(decoder.decode(files[CONTENT_PATHS.mockBlueprints])).item_schema;

describe("item_schema drift check", () => {
  it("finds no drift between the real item_schema and the Zod schema's reviewed copy", () => {
    expect(checkItemSchemaDrift(itemSchema)).toEqual([]);
  });

  it("ignores description text", () => {
    const changed = structuredClone(itemSchema);
    changed.properties.status.description = "reworded";
    expect(checkItemSchemaDrift(changed)).toEqual([]);
  });

  it("catches a changed enum, a new property, a removed requirement and a changed conditional", () => {
    const changed = structuredClone(itemSchema);
    changed.properties.status.enum.push("PUBLISHED");
    changed.properties.new_field = { type: "string" };
    changed.required = changed.required.filter((r: string) => r !== "explanation");
    changed.allOf[1].then.required = ["drop_if_4"];
    const diffs = checkItemSchemaDrift(changed);
    expect(diffs.map((d) => d.split(":")[0])).toEqual(["$", "new_field", "status"]);
    expect(diffs.find((d) => d.startsWith("$"))).toContain('"required"');
  });
});
