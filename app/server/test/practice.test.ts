import { describe, expect, it } from "vitest";
import { answerNext, makeApp } from "./helpers.ts";

describe("GET /api/practice-sets/:setId/next", () => {
  it("serves nothing in production, because every pilot item is DRAFT_FOR_REVIEW", async () => {
    const t = await makeApp({ mode: "production" });
    const { status, body } = await t.get("/api/practice-sets/PS-M09-U1/next");
    expect(status).toBe(200);
    expect(body).toEqual({
      done: true,
      mode: "production",
      setId: "PS-M09-U1",
      reason: "no servable items in production mode",
      counts: { total: 15, answered: 0, suspended: 0, notServable: 15 },
    });
  });

  it("serves the first item in set order in pilot_review, labelled, without the answer key", async () => {
    const t = await makeApp({ mode: "pilot_review" });
    const { body } = await t.get("/api/practice-sets/PS-M09-U1/next");
    const item = t.content.pilotItems.find((i) => i.item_id === "IT-10001")!;
    expect(body).toMatchObject({
      done: false,
      mode: "pilot_review",
      itemId: "IT-10001",
      position: 1,
      total: 15,
      stem: item.stem,
      options: item.options,
      optionCount: 5,
      label: "DRAFT_FOR_REVIEW",
      lessonLink: { id: "1.2", ref: "Lesson 1.2" },
    });
    const text = JSON.stringify(body);
    expect(text).not.toContain("answer_index");
    expect(text).not.toContain("answerIndex");
    expect(text).not.toContain(item.explanation);
    expect(Object.keys(body)).not.toContain("explanation");
  });

  it("serves 4 options from four_option_variant", async () => {
    const t = await makeApp();
    const { body } = await t.get("/api/practice-sets/PS-M09-U1/next?options=4");
    const item = t.content.pilotItems.find((i) => i.item_id === "IT-10001")!;
    expect(body.options).toEqual(item.four_option_variant!.options);
    expect(body.optionCount).toBe(4);
  });

  it("moves on in set order after each answer, then reports the set done", async () => {
    const t = await makeApp();
    const seen: number[] = [];
    for (let i = 0; i < 10; i++) seen.push((await answerNext(t, "PS-M09-U2", { correct: true })).question.position);
    expect(seen).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect((await t.get("/api/practice-sets/PS-M09-U2/next")).body).toMatchObject({ done: true, reason: "all items answered" });
  });

  it("skips an item suspended by an AMBIGUITY_REPORT flag", async () => {
    const t = await makeApp();
    await t.post("/api/items/IT-10001/flags", { flag: "AMBIGUITY_REPORT", note: "two options look right" });
    const { body } = await t.get("/api/practice-sets/PS-M09-U1/next");
    expect(body.itemId).toBe("IT-10002");
    expect(body.counts).toMatchObject({ suspended: 1 });
  });

  it("rejects an unknown set and an option count that is not allowed", async () => {
    const t = await makeApp();
    expect((await t.get("/api/practice-sets/PS-X/next")).status).toBe(404);
    expect((await t.get("/api/practice-sets/PS-M09-U1/next?options=3")).status).toBe(400);
  });
});

describe("POST /api/answers", () => {
  it("returns the key, explanation and lesson link for a correct answer, and stores the attempt", async () => {
    const t = await makeApp();
    const { result } = await answerNext(t, "PS-M09-U1", { correct: true, seconds: 30, confidence: "sure" });
    const item = t.content.pilotItems.find((i) => i.item_id === "IT-10001")!;
    expect(result).toMatchObject({
      itemId: "IT-10001",
      correct: true,
      answerIndex: item.answer_index,
      correctOption: item.options[item.answer_index],
      explanation: item.explanation,
      chosenRationale: null,
      lessonLink: { id: "1.2", ref: "Lesson 1.2", href: "/api/lessons/1.2" },
      label: "DRAFT_FOR_REVIEW",
      grade: 4,
      needsErrorTag: false,
      nextReviewDue: "2026-12-06",
      mastery: { microtopicId: "S2.A.1.04", state: "LEARNING" },
    });
    expect(result.mastery.pMastery).toBeGreaterThan(0.25);

    const row = t.db.prepare("SELECT * FROM attempts WHERE id = ?").get(result.attemptId) as any;
    expect(row).toMatchObject({
      item_id: "IT-10001",
      mode: "pilot_review",
      item_status: "DRAFT_FOR_REVIEW",
      chosen: item.answer_index,
      correct: 1,
      seconds: 30,
      confidence: "sure",
      options_served: 5,
      activity: "topic_practice",
      counts_toward_mastery: 1,
      study_date: "2026-12-05",
      grade: 4,
    });
    expect(row.item_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(t.db.prepare("SELECT p_mastery FROM microtopic_state WHERE microtopic_id = 'S2.A.1.04'").get()).toEqual({
      p_mastery: result.mastery.pMastery,
    });
    expect(t.db.prepare("SELECT interval_days, due_date FROM review_schedule WHERE item_id = 'IT-10001'").get()).toEqual({
      interval_days: 1,
      due_date: "2026-12-06",
    });
  });

  it("returns the rationale for the chosen wrong option and asks for an error tag", async () => {
    const t = await makeApp();
    const { question, result } = await answerNext(t, "PS-M09-U1", { correct: false });
    const item = t.content.pilotItems.find((i) => i.item_id === "IT-10001")!;
    const original = item.options.indexOf(question.options[result.chosen]);
    expect(result.correct).toBe(false);
    expect(result.chosenRationale).toBe(item.distractor_rationales![String(original)]);
    expect(result).toMatchObject({ grade: 0, needsErrorTag: true });
  });

  it("maps a 4-option choice back to the authored option for the rationale", async () => {
    const t = await makeApp();
    const { question, result } = await answerNext(t, "PS-M09-U1", { correct: false, options: 4 });
    const item = t.content.pilotItems.find((i) => i.item_id === "IT-10001")!;
    expect(question.optionCount).toBe(4);
    expect(result.answerIndex).toBe(item.four_option_variant!.answer_index);
    expect(result.correctOption).toBe(item.options[item.answer_index]);
    const chosenText = question.options[result.chosen];
    const original = item.options.indexOf(chosenText);
    expect(result.chosenRationale).toBe(item.distractor_rationales![String(original)]);
    const row = t.db.prepare("SELECT chosen, chosen_original, options_served FROM attempts").get() as any;
    expect(row).toEqual({ chosen: result.chosen, chosen_original: original, options_served: 4 });
  });

  it("raises mastery with repeated correct practice on draft items in pilot_review", async () => {
    const t = await makeApp();
    for (let i = 0; i < 6; i++) await answerNext(t, "PS-M09-U1", { correct: true });
    const progress = (await t.get("/api/progress")).body;
    expect(progress.microtopics.filter((m: any) => m.attempts > 0).length).toBeGreaterThan(0);
    expect(progress.byState.NOT_STARTED).toBeLessThan(29);
  });

  it("refuses a draft item in production with 409", async () => {
    const t = await makeApp({ mode: "production" });
    const response = await t.post("/api/answers", { itemId: "IT-10001", chosen: 0, optionsServed: 5, seconds: 20, confidence: "sure" });
    expect(response.status).toBe(409);
    expect(response.body).toEqual({ error: "item is not servable", reason: "status DRAFT_FOR_REVIEW is not served in production mode" });
    expect(t.db.prepare("SELECT COUNT(*) AS n FROM attempts").get()).toEqual({ n: 0 });
  });

  it.each([
    [{ itemId: "IT-10001", chosen: 9, optionsServed: 5, seconds: 20, confidence: "sure" }, 400, "chosen must be below 5"],
    [{ itemId: "IT-10001", chosen: 0, optionsServed: 3, seconds: 20, confidence: "sure" }, 400, "optionsServed"],
    [{ itemId: "IT-10001", chosen: 0, optionsServed: 5, seconds: -1, confidence: "sure" }, 400, "invalid request"],
    [{ itemId: "IT-10001", chosen: 0, optionsServed: 5, seconds: 20, confidence: "certain" }, 400, "invalid request"],
    [{ itemId: "IT-10001", chosen: 0, optionsServed: 5, seconds: 20, confidence: "sure", extra: 1 }, 400, "invalid request"],
    [{ itemId: "IT-99999", chosen: 0, optionsServed: 5, seconds: 20, confidence: "sure" }, 404, "no item IT-99999"],
  ])("rejects %j with %i", async (payload, status, message) => {
    const t = await makeApp();
    const response = await t.post("/api/answers", payload);
    expect(response.status).toBe(status);
    expect(response.body.error).toContain(message);
  });
});

describe("POST /api/attempts/:id/mistakes", () => {
  it("tags a wrong answer with a tag from error_taxonomy and returns its action", async () => {
    const t = await makeApp();
    const { result } = await answerNext(t, "PS-M09-U1", { correct: false });
    const first = await t.post(`/api/attempts/${result.attemptId}/mistakes`, { errorTag: "CONCEPT_GAP" });
    expect(first.body).toEqual({
      attemptId: result.attemptId,
      errorTag: "CONCEPT_GAP",
      action: "re-teach + 3 new items in 48h",
      alreadyTagged: false,
      tags: ["CONCEPT_GAP"],
    });
    const again = await t.post(`/api/attempts/${result.attemptId}/mistakes`, { errorTag: "CONCEPT_GAP" });
    expect(again.body).toMatchObject({ alreadyTagged: true, tags: ["CONCEPT_GAP"] });
    await t.post(`/api/attempts/${result.attemptId}/mistakes`, { errorTag: "MISREAD_QUESTION" });
    expect(t.db.prepare("SELECT error_tag FROM mistakes ORDER BY id").all()).toEqual([
      { error_tag: "CONCEPT_GAP" },
      { error_tag: "MISREAD_QUESTION" },
    ]);
  });

  it("refuses to tag a correct answer, an unknown tag or an unknown attempt", async () => {
    const t = await makeApp();
    const { result } = await answerNext(t, "PS-M09-U1", { correct: true });
    expect((await t.post(`/api/attempts/${result.attemptId}/mistakes`, { errorTag: "CONCEPT_GAP" })).status).toBe(409);
    expect((await t.post(`/api/attempts/${result.attemptId}/mistakes`, { errorTag: "CARELESS" })).status).toBe(400);
    expect((await t.post("/api/attempts/999/mistakes", { errorTag: "CONCEPT_GAP" })).status).toBe(404);
    expect((await t.post("/api/attempts/abc/mistakes", { errorTag: "CONCEPT_GAP" })).status).toBe(404);
  });
});
