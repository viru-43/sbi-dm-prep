import { describe, expect, it } from "vitest";
import { type Item, isServable, itemSchema, parseServingMode, serveItem } from "../src/index.ts";
import { createFsSource } from "../node/index.ts";
import { loadContent } from "../src/index.ts";
import { validItem } from "./helpers.ts";
import { realPolicy } from "./study-helpers.ts";

const policy = realPolicy();
const withStatus = (status: unknown) => ({ ...validItem(), status });
const withoutStatus = () => {
  const item = validItem();
  delete item.status;
  return item;
};

describe("isServable in production", () => {
  it("serves an APPROVED item that passes item_schema, without a label", () => {
    const result = isServable(withStatus("APPROVED"), "production", policy);
    expect(result).toMatchObject({ servable: true, label: null });
  });

  it("never serves DRAFT_FOR_REVIEW", () => {
    expect(isServable(withStatus("DRAFT_FOR_REVIEW"), "production", policy)).toEqual({
      servable: false,
      reason: "status DRAFT_FOR_REVIEW is not served in production mode",
    });
  });

  it.each(["REVISE", "RETIRED"])("never serves %s", (status) => {
    expect(isServable(withStatus(status), "production", policy).servable).toBe(false);
  });

  it("rejects an item with no status", () => {
    const result = isServable(withoutStatus(), "production", policy);
    expect(result.servable).toBe(false);
    expect(!result.servable && result.reason).toMatch(/^fails item_schema: status:/);
  });

  it.each([["approved"], ["APPROVED "], ["DRAFT_FOR_REVIEW: reviewed"], [null], [""]])("rejects status %j", (status) => {
    const result = isServable(withStatus(status), "production", policy);
    expect(result.servable).toBe(false);
    expect(!result.servable && result.reason).toMatch(/^fails item_schema: status:/);
  });

  it("rejects an APPROVED item that fails item_schema", () => {
    const item = { ...withStatus("APPROVED"), stem: "Too short" };
    expect(isServable(item, "production", policy)).toMatchObject({ servable: false, reason: expect.stringContaining("stem") });
  });

  it("reads the approved status from the policy (mock_blueprints.json)", () => {
    const strict = { ...policy, serving: { ...policy.serving, approvedStatus: "RETIRED" } };
    expect(isServable(withStatus("APPROVED"), "production", strict).servable).toBe(false);
  });
});

describe("isServable in pilot_review", () => {
  it("serves DRAFT_FOR_REVIEW with a label the screen must show", () => {
    expect(isServable(withStatus("DRAFT_FOR_REVIEW"), "pilot_review", policy)).toMatchObject({
      servable: true,
      label: "DRAFT_FOR_REVIEW",
    });
  });

  it("serves APPROVED without a label", () => {
    expect(isServable(withStatus("APPROVED"), "pilot_review", policy)).toMatchObject({ servable: true, label: null });
  });

  it.each(["REVISE", "RETIRED"])("never serves %s", (status) => {
    expect(isServable(withStatus(status), "pilot_review", policy)).toEqual({
      servable: false,
      reason: `status ${status} is not served in pilot_review mode`,
    });
  });

  it("rejects an item with no status", () => {
    expect(isServable(withoutStatus(), "pilot_review", policy).servable).toBe(false);
  });

  it("rejects an unknown mode", () => {
    expect(() => isServable(validItem(), "preview" as never, policy)).toThrow("unknown serving mode");
  });
});

describe("the 51 real pilot items", async () => {
  const content = await loadContent(createFsSource());

  it("are all refused in production", () => {
    expect(content.modules.find((m) => m.pilot)!.items.filter((i) => isServable(i, "production", content.policy).servable)).toEqual([]);
  });

  it("are all served with the DRAFT_FOR_REVIEW label in pilot_review", () => {
    const results = content.modules.find((m) => m.pilot)!.items.map((i) => isServable(i, "pilot_review", content.policy));
    expect(results.every((r) => r.servable && r.label === "DRAFT_FOR_REVIEW")).toBe(true);
  });
});

describe("serving counts over all 21 modules", async () => {
  const content = await loadContent(createFsSource());
  const served = (mode: "production" | "pilot_review") => content.items.filter((i) => isServable(i, mode, content.policy).servable);

  it("serves exactly the 778 APPROVED items in production, unlabelled", () => {
    const production = served("production");
    expect(production).toHaveLength(778);
    expect(production.every((i) => i.status === "APPROVED")).toBe(true);
    expect(production.some((i) => content.modules.find((m) => m.pilot)!.items.includes(i))).toBe(false);
    const results = content.items.filter((i) => i.status === "APPROVED").map((i) => isServable(i, "production", content.policy));
    expect(results.every((r) => r.servable && r.label === null)).toBe(true);
  });

  it("adds only the 51 M09 drafts in pilot_review, labelled, and approved items stay unlabelled", () => {
    const pilotReview = served("pilot_review");
    expect(pilotReview).toHaveLength(778 + 51);
    const labelled = content.items
      .map((i) => ({ i, r: isServable(i, "pilot_review", content.policy) }))
      .filter(({ r }) => r.servable && r.label !== null);
    expect(labelled).toHaveLength(51);
    expect(labelled.every(({ i }) => i.status === "DRAFT_FOR_REVIEW" && i.item_id.startsWith("IT-100"))).toBe(true);
  });

  it("never serves the two RETIRED items, in either mode", () => {
    const retired = content.items.filter((i) => i.status === "RETIRED");
    expect(retired.map((i) => i.item_id)).toEqual(["IT-13177", "IT-13200"]);
    for (const item of retired) {
      for (const mode of ["production", "pilot_review"] as const) {
        expect(isServable(item, mode, content.policy)).toEqual({ servable: false, reason: `status RETIRED is not served in ${mode} mode` });
      }
    }
  });
});

describe("parseServingMode (APP_MODE)", () => {
  it("defaults to production and accepts only the two modes", () => {
    expect(parseServingMode(undefined)).toBe("production");
    expect(parseServingMode("")).toBe("production");
    expect(parseServingMode("production")).toBe("production");
    expect(parseServingMode("pilot_review")).toBe("pilot_review");
    expect(() => parseServingMode("pilot")).toThrow('APP_MODE must be "production" or "pilot_review"');
  });
});

describe("serveItem", () => {
  const item = itemSchema.parse(validItem()) as Item;

  it("serves 5 options as authored", () => {
    expect(serveItem(item, 5, policy)).toEqual({
      itemId: "IT-10001",
      stem: item.stem,
      options: item.options,
      answerIndex: 4,
      optionCount: 5,
    });
  });

  it("serves 4 options from four_option_variant", () => {
    const served = serveItem(item, 4, policy);
    expect(served.options).toEqual(item.four_option_variant!.options);
    expect(served.answerIndex).toBe(item.four_option_variant!.answer_index);
    expect(served.optionCount).toBe(4);
    expect(served.options[served.answerIndex]).toBe(item.options[item.answer_index]);
    expect(served.options).not.toContain(item.options[item.drop_if_4!]);
  });

  it("serves every real item as 4 options with the same keyed answer", async () => {
    const content = await loadContent(createFsSource());
    for (const pilot of content.items) {
      const served = serveItem(pilot, 4, content.policy);
      expect(served.options).toEqual(pilot.four_option_variant!.options);
      expect(served.options[served.answerIndex]).toBe(pilot.options[pilot.answer_index]);
    }
  });

  it("rejects an option count that is not allowed", () => {
    expect(() => serveItem(item, 3, policy)).toThrow("option count 3 is not allowed");
  });

  it("serves a 4-option item as authored and refuses to serve it with 5", () => {
    const four = itemSchema.parse({
      ...validItem(),
      options: ["a", "b", "c", "d"],
      answer_index: 1,
      drop_if_4: null,
      four_option_variant: undefined,
    }) as Item;
    expect(serveItem(four, 4, policy).options).toEqual(["a", "b", "c", "d"]);
    expect(() => serveItem(four, 5, policy)).toThrow("cannot be served with 5");
  });
});
