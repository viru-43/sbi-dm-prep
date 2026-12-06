import { describe, expect, it } from "vitest";
import { newCard, scheduleReview } from "@sbi-dm/core";
import { answerNext, makeApp } from "./helpers.ts";

describe("GET /api/meta", () => {
  it("returns the mode and the study parameters from the rules files", async () => {
    const t = await makeApp({ mode: "pilot_review" });
    const { policy } = t.content;
    const { body } = await t.get("/api/meta");
    expect(body).toMatchObject({
      mode: "pilot_review",
      today: "2026-12-05",
      examDate: null,
      pilotModuleId: "M09",
      serving: { allowedOptionCounts: [...policy.serving.allowedOptionCounts], defaultOptionCount: policy.serving.defaultOptionCount, approvedStatus: "APPROVED" },
      timing: { confidentSeconds: 75 },
      confidence: ["sure", "unsure", "guess"],
    });
    expect(body.serving.allowedOptionCounts).toEqual([4, 5]);
    expect(body.errorTags.map((e: any) => e.tag)).toEqual([...policy.errors.taxonomy]);
    expect(body.errorTags.find((e: any) => e.tag === "CONCEPT_GAP").action).toBe("re-teach + 3 new items in 48h");
    expect(body.flags.map((f: any) => [f.flag, f.noteRequired])).toEqual([
      ["KEY_CHECK", false],
      ["AMBIGUITY_REPORT", false],
      ["OTHER", true],
    ]);
    expect(body.flags[0].description).toBe(policy.itemQualityFlags.KEY_CHECK);
  });

  it("reports production mode", async () => {
    const t = await makeApp({ mode: "production", examDate: "2027-01-10" });
    expect((await t.get("/api/meta")).body).toMatchObject({ mode: "production", examDate: "2027-01-10" });
  });
});

describe("notes and units", () => {
  it("serves the module sections of every module", async () => {
    const t = await makeApp();
    const { status, body } = await t.get("/api/modules/M09/notes");
    expect(status).toBe(200);
    expect(body.title).toMatch(/^Module M09/);
    expect(body.before.map((s: any) => s.title)).toEqual(["How to use these notes", "Module map"]);
    expect(body.after[0].title).toBe("Module M09 final revision sheet (one page)");
    expect(body.after[0].bodyMarkdown.length).toBeGreaterThan(100);
    expect(body.units.map((u: any) => u.unit)).toEqual([0, 1, 2, 3, 4]);
    const m06 = (await t.get("/api/modules/M06/notes")).body;
    expect(m06).toMatchObject({ moduleId: "M06", units: [{ unit: 1 }] });
    expect(m06.after[0].title).toBe("Module M06 final revision sheet (one page)");
    expect((await t.get("/api/modules/M99/notes")).status).toBe(404);
  });

  it("serves a unit with its sections, lessons in order and its practice set, never locked", async () => {
    const t = await makeApp();
    await t.post("/api/lessons/M09-1.1/studied");
    const { body } = await t.get("/api/modules/M09/units/1");
    expect(body).toMatchObject({
      unit: 1,
      officialBulletId: "S2.A.1",
      studiedLessons: 1,
      practiceSet: { setId: "PS-M09-U1", itemCount: 15, locked: false },
      previousUnit: 0,
      nextUnit: 2,
    });
    expect(body.intro.map((s: any) => s.title)).toEqual(["Unit learning objectives", "The big picture"]);
    expect(body.closing.at(-1).title).toBe("Unit 1 revision summary");
    expect(body.lessons.map((l: any) => l.id)).toEqual(["1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7", "1.8"].map((n) => `M09-${n}`));
    expect(body).toMatchObject({ moduleId: "M09", moduleTitle: "Generative AI and LLM fundamentals" });
    expect(body.lessons.every((l: any) => l.locked === false)).toBe(true);
    expect(body.lessons[0].studied).toBe(true);
  });

  it("has no practice set for the bridge unit and rejects unknown units", async () => {
    const t = await makeApp();
    const { body } = await t.get("/api/modules/M09/units/0");
    expect(body).toMatchObject({ unit: 0, practiceSet: null, previousUnit: null, nextUnit: 1 });
    expect(body.closing[0].title).toMatch(/^Bridge self-check/);
    expect((await t.get("/api/modules/M09/units/4")).body.nextUnit).toBeNull();
    expect((await t.get("/api/modules/M09/units/9")).status).toBe(404);
    expect((await t.get("/api/modules/M09/units/1x")).status).toBe(404);
    expect((await t.get("/api/modules/M99/units/1")).status).toBe(404);
  });

  it("serves the units of other modules, with their own practice sets", async () => {
    const t = await makeApp({ mode: "production" });
    const { body } = await t.get("/api/modules/M13/units/5");
    expect(body).toMatchObject({
      moduleId: "M13",
      unit: 5,
      officialBulletId: "S3.A.5",
      practiceSet: { setId: "PS-M13-U5", itemCount: 14, locked: false },
      previousUnit: 4,
      nextUnit: null,
    });
    expect(body.lessons).toHaveLength(6);
    expect((await t.get("/api/modules/M13/units/0")).status).toBe(404);
  });
});

describe("GET /api/items/:itemId/question", () => {
  it("serves one item without its key, through the same serving rules", async () => {
    const t = await makeApp();
    const { status, body } = await t.get("/api/items/IT-10020/question?options=4");
    const item = t.content.items.find((i) => i.item_id === "IT-10020")!;
    expect(status).toBe(200);
    expect(body).toMatchObject({ itemId: "IT-10020", setId: item.practice_set_id, optionCount: 4, label: "DRAFT_FOR_REVIEW", dueDate: null });
    expect(body.options).toEqual(item.four_option_variant!.options);
    const text = JSON.stringify(body);
    expect(text).not.toContain("answer_index");
    expect(text).not.toContain(item.explanation);
  });

  it("refuses drafts in production, suspended items, bad option counts and unknown items", async () => {
    const production = await makeApp({ mode: "production" });
    expect((await production.get("/api/items/IT-10001/question")).status).toBe(409);
    const t = await makeApp();
    await t.post("/api/items/IT-10001/flags", { flag: "AMBIGUITY_REPORT", note: "two right answers" });
    expect((await t.get("/api/items/IT-10001/question")).body).toMatchObject({ error: "item is suspended for review" });
    expect((await t.get("/api/items/IT-10002/question?options=3")).status).toBe(400);
    expect((await t.get("/api/items/IT-99999/question")).status).toBe(404);
  });

  it("shows the due date of an answered item", async () => {
    const t = await makeApp();
    await answerNext(t, "PS-M09-U1", { correct: true });
    expect((await t.get("/api/items/IT-10001/question")).body.dueDate).toBe("2026-12-06");
  });
});

describe("POST /api/answers with activity srs_review", () => {
  it("records a spaced-repetition review that counts toward mastery and keeps the card before it", async () => {
    const t = await makeApp();
    await answerNext(t, "PS-M09-U1", { correct: true });
    t.advanceDays(1);
    const question = (await t.get("/api/items/IT-10001/question")).body;
    const item = t.content.items.find((i) => i.item_id === "IT-10001")!;
    const chosen = question.options.indexOf(item.options[item.answer_index]);
    const { body } = await t.post("/api/answers", { itemId: "IT-10001", chosen, optionsServed: 5, seconds: 20, confidence: "sure", activity: "srs_review" });
    expect(body).toMatchObject({ activity: "srs_review", correct: true, nextReviewDue: "2026-12-09" });
    const rows = t.db.prepare("SELECT activity, counts_toward_mastery, card_before FROM attempts ORDER BY id").all() as any[];
    expect(rows.map((r) => [r.activity, r.counts_toward_mastery])).toEqual([
      ["topic_practice", 1],
      ["srs_review", 1],
    ]);
    expect(rows[0].card_before).toBeNull();
    expect(JSON.parse(rows[1].card_before)).toMatchObject({ itemId: "IT-10001", intervalDays: 1, dueDate: "2026-12-06" });
  });

  it("rejects activities the web app does not record", async () => {
    const t = await makeApp();
    const response = await t.post("/api/answers", { itemId: "IT-10001", chosen: 0, optionsServed: 5, seconds: 20, confidence: "sure", activity: "diagnostic_stage_1" });
    expect(response.status).toBe(400);
  });

  it("ignores recognisedAfterReveal on a correct answer", async () => {
    const t = await makeApp();
    const { result } = await answerNext(t, "PS-M09-U1", { correct: true, recognisedAfterReveal: true });
    expect(result).toMatchObject({ correct: true, recognisedAfterReveal: false, grade: 4 });
  });
});

describe("PATCH /api/attempts/:id/recognised", () => {
  it("regrades a wrong answer 0 -> 1 -> 0 and reschedules from the card before it, leaving mastery alone", async () => {
    const t = await makeApp();
    const { policy } = t.content;
    const { result } = await answerNext(t, "PS-M09-U1", { correct: false });
    expect(result.grade).toBe(0);
    const mastery = () => t.db.prepare("SELECT p_mastery, last_evidence_date, current_interval_days FROM microtopic_state").get();
    const card = () => t.db.prepare("SELECT ease, interval_days, repetitions, lapses, due_date, leech FROM review_schedule WHERE item_id = 'IT-10001'").get() as any;
    const masteryBefore = mastery();
    const cardAtZero = card();

    const up = await t.patch(`/api/attempts/${result.attemptId}/recognised`, { recognised: true });
    expect(up.body).toEqual({ attemptId: result.attemptId, recognised: true, grade: 1, nextReviewDue: "2026-12-06", needsErrorTag: true });
    const expected = scheduleReview(newCard("IT-10001", policy), 1, { reviewDate: "2026-12-05" }, policy).card;
    expect(card()).toMatchObject({ ease: expected.ease, interval_days: expected.intervalDays, lapses: 1, due_date: expected.dueDate });
    expect(t.db.prepare("SELECT grade, recognised_after_reveal FROM attempts").get()).toEqual({ grade: 1, recognised_after_reveal: 1 });
    expect(mastery()).toEqual(masteryBefore);

    const down = await t.patch(`/api/attempts/${result.attemptId}/recognised`, { recognised: false });
    expect(down.body).toMatchObject({ grade: 0, recognised: false });
    expect(card()).toEqual(cardAtZero);
    expect(mastery()).toEqual(masteryBefore);
  });

  it("refuses a correct answer, a superseded attempt, an unknown attempt and a bad body", async () => {
    const t = await makeApp();
    const right = (await answerNext(t, "PS-M09-U1", { correct: true })).result;
    expect((await t.patch(`/api/attempts/${right.attemptId}/recognised`, { recognised: true })).status).toBe(409);

    const wrong = (await answerNext(t, "PS-M09-U1", { correct: false })).result;
    const item = t.content.items.find((i) => i.item_id === wrong.itemId)!;
    await t.post("/api/answers", { itemId: wrong.itemId, chosen: item.answer_index === 0 ? 1 : 0, optionsServed: 5, seconds: 20, confidence: "sure", activity: "srs_review" });
    const superseded = await t.patch(`/api/attempts/${wrong.attemptId}/recognised`, { recognised: true });
    expect(superseded.status).toBe(409);
    expect(superseded.body.error).toMatch(/latest attempt/);

    expect((await t.patch("/api/attempts/999/recognised", { recognised: true })).status).toBe(404);
    expect((await t.patch("/api/attempts/abc/recognised", { recognised: true })).status).toBe(404);
    expect((await t.patch(`/api/attempts/${wrong.attemptId}/recognised`, { recognised: "yes" })).status).toBe(400);
  });
});

describe("GET /api/mistakes", () => {
  it("lists wrong answers newest first with their tags, and filters by tag", async () => {
    const t = await makeApp();
    const first = (await answerNext(t, "PS-M09-U1", { correct: false })).result;
    await answerNext(t, "PS-M09-U1", { correct: true });
    const third = (await answerNext(t, "PS-M09-U1", { correct: false })).result;
    await t.post(`/api/attempts/${first.attemptId}/mistakes`, { errorTag: "CONCEPT_GAP" });
    await t.post(`/api/attempts/${first.attemptId}/mistakes`, { errorTag: "MISREAD_QUESTION" });
    await t.patch(`/api/attempts/${third.attemptId}/recognised`, { recognised: true });

    const all = (await t.get("/api/mistakes")).body;
    expect(all.items.map((m: any) => m.attemptId)).toEqual([third.attemptId, first.attemptId]);
    expect(all.counts).toMatchObject({ CONCEPT_GAP: 1, MISREAD_QUESTION: 1 });
    const item = t.content.items.find((i) => i.item_id === "IT-10001")!;
    expect(all.items[1]).toMatchObject({
      itemId: "IT-10001",
      microtopicId: "S2.A.1.04",
      stem: item.stem,
      correctOption: item.options[item.answer_index],
      explanation: item.explanation,
      recognisedAfterReveal: false,
      tags: [
        { tag: "CONCEPT_GAP", action: "re-teach + 3 new items in 48h" },
        { tag: "MISREAD_QUESTION", action: t.content.policy.errors.actions.MISREAD_QUESTION },
      ],
      lessonLink: { id: "M09-1.2", moduleId: "M09" },
    });
    expect(all.items[1].chosenOption).not.toBe(all.items[1].correctOption);
    expect(all.items[1].chosenRationale).toBe(item.distractor_rationales![String(item.options.indexOf(all.items[1].chosenOption))]);
    expect(all.items[0]).toMatchObject({ recognisedAfterReveal: true, grade: 1, tags: [] });

    const filtered = (await t.get("/api/mistakes?tag=CONCEPT_GAP")).body;
    expect(filtered.tag).toBe("CONCEPT_GAP");
    expect(filtered.items.map((m: any) => m.attemptId)).toEqual([first.attemptId]);
    expect((await t.get("/api/mistakes?tag=CARELESS")).status).toBe(400);
  });
});
