import { describe, expect, it } from "vitest";
import { itemSchema, parseItemRecords, parseLearnerItemIds, studyItemSchema } from "../src/index.ts";
import { validItem } from "./helpers.ts";

function messages(item: unknown): string[] {
  const result = itemSchema.safeParse(item);
  return result.success ? [] : result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`);
}

function withChange(change: (item: Record<string, any>) => void): Record<string, any> {
  const item = validItem();
  change(item);
  return item;
}

describe("itemSchema (item_schema of mock_blueprints.json)", () => {
  it("accepts a valid 5-option item and keeps extra fields", () => {
    const result = itemSchema.safeParse(validItem());
    expect(result.success).toBe(true);
    expect(result.data).toMatchObject({ practice_set_id: "PS-M09-U1", status: "DRAFT_FOR_REVIEW" });
  });

  it.each([
    "item_id", "microtopic_id", "bullet_id", "section_id", "stem", "options", "answer_index", "difficulty",
    "cognitive_level", "qbank_tier", "classification", "source_basis", "status", "reference_source_ids", "explanation",
  ])("rejects an item missing required field %s", (field) => {
    expect(messages(withChange((i) => delete i[field])).some((m) => m.startsWith(`${field}:`))).toBe(true);
  });

  it.each(["APPROVED", "DRAFT_FOR_REVIEW", "REVISE", "RETIRED"])("accepts status %s", (status) => {
    expect(messages(withChange((i) => (i.status = status)))).toEqual([]);
  });

  it.each([
    ["an unknown value", "PUBLISHED"],
    ["a decorated value", "DRAFT_FOR_REVIEW: not yet human-reviewed"],
    ["the wrong case", "approved"],
    ["null", null],
  ])("rejects status with %s", (_label, status) => {
    expect(messages(withChange((i) => (i.status = status)))).toEqual([expect.stringMatching(/^status:/)]);
  });

  it.each([
    ["item_id", "IT-1"],
    ["microtopic_id", "S5.A.1.01"],
    ["section_id", "S5"],
    ["difficulty", "D6"],
    ["qbank_tier", "EASY"],
    ["classification", "EXPLICIT"],
    ["source_basis", "COPIED"],
    ["stem", "Too short"],
    ["explanation", ""],
    ["reference_source_ids", []],
    ["reference_source_ids", ["SRC-1"]],
    ["as_of_date", "05-12-2026"],
    ["distractor_rationales", { "5": "x" }],
  ])("rejects an invalid %s (%j)", (field, value) => {
    expect(messages(withChange((i) => (i[field] = value))).some((m) => m.startsWith(field))).toBe(true);
  });

  it("requires ext_pattern_record_ids and ext_source_ids when source_basis is PATTERN_FROM_EXTERNAL", () => {
    expect(messages(withChange((i) => (i.source_basis = "PATTERN_FROM_EXTERNAL")))).toEqual([
      "ext_pattern_record_ids: is required when source_basis is PATTERN_FROM_EXTERNAL",
      "ext_source_ids: is required when source_basis is PATTERN_FROM_EXTERNAL",
    ]);
    const ok = withChange((i) => {
      i.source_basis = "PATTERN_FROM_EXTERNAL";
      i.ext_pattern_record_ids = ["GATE2024-Q001"];
      i.ext_source_ids = ["SRC-010"];
    });
    expect(messages(ok)).toEqual([]);
    expect(messages({ ...ok, ext_pattern_record_ids: ["OTHER-Q001"] })).toEqual([expect.stringMatching(/^ext_pattern_record_ids\.0:/)]);
  });

  it("requires drop_if_4 and four_option_variant for a 5-option item", () => {
    expect(messages(withChange((i) => delete i.drop_if_4))).toEqual(["drop_if_4: is required when options has 5 items"]);
    expect(messages(withChange((i) => delete i.four_option_variant))).toEqual([
      "four_option_variant: is required when options has 5 items",
    ]);
  });

  it("accepts a 4-option item without drop_if_4 or four_option_variant", () => {
    const item = withChange((i) => {
      i.options = i.options.slice(0, 4);
      i.answer_index = 0;
      delete i.drop_if_4;
      delete i.four_option_variant;
    });
    expect(messages(item)).toEqual([]);
  });

  it("requires standards_detail_note (10+ characters) when standards_detail_flag is true", () => {
    expect(messages(withChange((i) => (i.standards_detail_flag = true)))).toEqual([
      "standards_detail_note: is required when standards_detail_flag is true",
    ]);
    expect(messages(withChange((i) => ((i.standards_detail_flag = true), (i.standards_detail_note = "short"))))).toEqual([
      expect.stringMatching(/^standards_detail_note:/),
    ]);
    expect(messages(withChange((i) => ((i.standards_detail_flag = true), (i.standards_detail_note = "Names the clause tested"))))).toEqual([]);
  });

  it("requires as_of_date, author and reviewer for stage BP-DIAG-1, allowing a null reviewer", () => {
    const diag = (change: (i: Record<string, any>) => void) => withChange((i) => ((i.stage = "BP-DIAG-1"), change(i)));
    expect(messages(diag(() => {}))).toEqual([]);
    expect(messages(diag((i) => (delete i.as_of_date, delete i.author, delete i.reviewer)))).toEqual([
      "as_of_date: is required when stage is BP-DIAG-1",
      "author: is required when stage is BP-DIAG-1",
      "reviewer: is required when stage is BP-DIAG-1",
    ]);
  });

  describe("pipeline checks from compatibility_note", () => {
    it("rejects answer_index beyond the options", () => {
      const item = withChange((i) => {
        i.options = i.options.slice(0, 4);
        i.answer_index = 4;
        delete i.drop_if_4;
        delete i.four_option_variant;
      });
      expect(messages(item)).toEqual(["answer_index: is 4 but there are only 4 options"]);
    });

    it("rejects drop_if_4 equal to the answer, out of range, or null on a 5-option item", () => {
      expect(messages(withChange((i) => (i.drop_if_4 = 4)))).toContain("drop_if_4: must not be the keyed answer");
      expect(messages(withChange((i) => (i.drop_if_4 = 7)))).toContain("drop_if_4: is 7, outside the 5 options");
      expect(messages(withChange((i) => (i.drop_if_4 = null)))).toContain("drop_if_4: must be an option index when options has 5 items");
    });

    it("rejects a four-option variant that misses the answer, keeps the dropped option or names another item", () => {
      expect(messages(withChange((i) => (i.four_option_variant.answer_index = 0)))).toEqual([
        "four_option_variant.answer_index: does not point at the keyed answer of the 5-option item",
      ]);
      expect(messages(withChange((i) => (i.four_option_variant.options[0] = "Requests per day")))).toEqual(
        expect.arrayContaining(["four_option_variant.options: still contains the dropped option"]),
      );
      expect(messages(withChange((i) => (i.four_option_variant.options[0] = "Something new")))).toEqual([
        "four_option_variant.options: is not the 5 options minus options[drop_if_4]",
      ]);
      expect(messages(withChange((i) => (i.four_option_variant.derived_from = "IT-99999")))).toEqual([
        "four_option_variant.derived_from: is IT-99999, expected IT-10001",
      ]);
    });

    it("rejects duplicate or extra fields in the four-option variant", () => {
      expect(messages(withChange((i) => (i.four_option_variant.options[1] = i.four_option_variant.options[0])))).toEqual(
        expect.arrayContaining(["four_option_variant.options: options must be unique"]),
      );
      expect(messages(withChange((i) => (i.four_option_variant.extra = 1)))).toEqual([
        expect.stringMatching(/^four_option_variant:/),
      ]);
    });
  });
});

describe("studyItemSchema and parseItemRecords", () => {
  it("requires practice-set placement and a lesson_ref", () => {
    const item = validItem();
    expect(studyItemSchema.safeParse(item).success).toBe(true);
    for (const [field, value] of [["practice_set_id", "SET-1"], ["set_position", 0], ["lesson_ref", "Lesson 1.2"], ["lesson_ref", "notes.txt Lesson 1.2"], ["practice_set_id", "PS-X-U1"]] as const) {
      expect(studyItemSchema.safeParse({ ...item, [field]: value }).success).toBe(false);
    }
  });

  it("checks the item count and duplicate IDs, labelling errors by item_id", () => {
    const a = validItem();
    const b = { ...validItem(), status: "PUBLISHED" };
    const file = (items: unknown[]) => JSON.stringify({ status: "DRAFT_FOR_REVIEW", items });
    expect(parseItemRecords(file([a]), "items.json", 1)).toHaveLength(1);
    expect(() => parseItemRecords(file([a]), "items.json", 2)).toThrow("has 1 items, expected 2");
    expect(() => parseItemRecords(file([a, a]), "items.json", 2)).toThrow("duplicate item_id IT-10001");
    expect(() => parseItemRecords(file([a, b]), "items.json", 2)).toThrow(/items\.json: IT-10001 status:/);
  });
});

describe("module author records", () => {
  it("accept any module's notes file in lesson_ref", () => {
    const item = { ...validItem(), lesson_ref: "m06_learning_notes.md Lesson 1.3", practice_set_id: "PS-M06-U1", status: "APPROVED" };
    expect(studyItemSchema.safeParse(item).success).toBe(true);
  });

  it("take each item's status from the item, never from the file's top-level status", () => {
    const file = JSON.stringify({ status: "REVIEWED (see review block)", items: [{ ...validItem(), status: "RETIRED" }] });
    expect(parseItemRecords(file, "items.json", 1)[0]!.status).toBe("RETIRED");
  });
});

describe("parseLearnerItemIds", () => {
  it("reads the item_ids of every set and refuses duplicates", () => {
    const file = (ids: string[][]) => JSON.stringify({ sets: ids.map((items, i) => ({ set_id: `PS-M06-U${i + 1}`, items: items.map((item_id) => ({ item_id, status: "DRAFT_FOR_REVIEW" })) })) });
    expect(parseLearnerItemIds(file([["IT-12000", "IT-12001"], ["IT-12002"]]), "q.json")).toEqual(["IT-12000", "IT-12001", "IT-12002"]);
    expect(() => parseLearnerItemIds(file([["IT-12000"], ["IT-12000"]]), "q.json")).toThrow("duplicate item_id IT-12000");
    expect(() => parseLearnerItemIds("{}", "q.json")).toThrow(/q\.json/);
  });
});
