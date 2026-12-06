import { describe, expect, it } from "vitest";
import { answerNext, makeApp } from "./helpers.ts";

describe("serving across all 21 modules", () => {
  it("serves 778 items in production: every APPROVED item and nothing else", async () => {
    const t = await makeApp({ mode: "production" });
    const served: string[] = [];
    const refused: Record<string, string[]> = {};
    for (const item of t.content.items) {
      const { status, body } = await t.get(`/api/items/${item.item_id}/question`);
      if (status === 200) {
        expect(body.label).toBeNull();
        served.push(item.item_id);
      } else {
        expect(status).toBe(409);
        (refused[body.reason] ??= []).push(item.item_id);
      }
    }
    expect(served).toHaveLength(778);
    expect(served.every((id) => t.content.items.find((i) => i.item_id === id)!.status === "APPROVED")).toBe(true);
    expect(refused["status DRAFT_FOR_REVIEW is not served in production mode"]).toHaveLength(51);
    expect(refused["status RETIRED is not served in production mode"]).toEqual(["IT-13177", "IT-13200"]);
  });

  it("serves 829 in pilot_review: the 778 approved items unlabelled and the 51 M09 drafts labelled", async () => {
    const t = await makeApp({ mode: "pilot_review" });
    const labels: Record<string, number> = {};
    for (const item of t.content.items) {
      const { status, body } = await t.get(`/api/items/${item.item_id}/question`);
      if (status === 200) labels[String(body.label)] = (labels[String(body.label)] ?? 0) + 1;
    }
    expect(labels).toEqual({ null: 778, DRAFT_FOR_REVIEW: 51 });
  });

  it("never serves or accepts an answer for a RETIRED item, in either mode", async () => {
    for (const mode of ["production", "pilot_review"] as const) {
      const t = await makeApp({ mode });
      for (const itemId of ["IT-13177", "IT-13200"]) {
        expect((await t.get(`/api/items/${itemId}/question`)).status).toBe(409);
        const answer = await t.post("/api/answers", { itemId, chosen: 0, optionsServed: 5, seconds: 20, confidence: "sure" });
        expect(answer).toEqual({ status: 409, body: { error: "item is not servable", reason: `status RETIRED is not served in ${mode} mode` } });
      }
    }
  });

  it("skips the RETIRED item when working through its practice set", async () => {
    const t = await makeApp({ mode: "production" });
    const served: string[] = [];
    for (;;) {
      const next = (await t.get("/api/practice-sets/PS-M18-U2/next")).body;
      if (next.done) {
        expect(next).toMatchObject({ reason: "no servable items in production mode", counts: { total: 13, answered: 12, notServable: 1 } });
        break;
      }
      served.push(next.itemId);
      await answerNext(t, "PS-M18-U2", { correct: true });
    }
    expect(served).toHaveLength(12);
    expect(served).not.toContain("IT-13177");
  });

  it("serves an approved M06 question in production, linked to its own module's lesson, and counts it toward mastery", async () => {
    const t = await makeApp({ mode: "production" });
    const { question, result } = await answerNext(t, "PS-M06-U1", { correct: true });
    expect(question).toMatchObject({ done: false, mode: "production", setId: "PS-M06-U1", itemId: "IT-12000", label: null });
    expect(question.lessonLink).toEqual({ id: "M06-1.3", moduleId: "M06", ref: "Lesson 1.3", title: expect.any(String), href: "/api/lessons/M06-1.3" });
    expect(result).toMatchObject({ correct: true, label: null, mastery: { microtopicId: "S1.B.4.02" } });
    const row = t.db.prepare("SELECT item_status, counts_toward_mastery, mode FROM attempts").get();
    expect(row).toEqual({ item_status: "APPROVED", counts_toward_mastery: 1, mode: "production" });
  });
});
