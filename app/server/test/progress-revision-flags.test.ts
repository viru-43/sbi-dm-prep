import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parseCsv } from "@sbi-dm/core";
import { FEEDBACK_COLUMNS, FEEDBACK_FILE } from "../src/app.ts";
import { answerNext, makeApp } from "./helpers.ts";

describe("GET /api/progress", () => {
  it("starts with nothing studied and every microtopic of every module NOT_STARTED", async () => {
    const t = await makeApp({ mode: "production" });
    const { body } = await t.get("/api/progress");
    expect(body.mode).toBe("production");
    expect(body.lessons).toMatchObject({ studied: 0, total: 377 });
    expect(body.lessons.perModule).toHaveLength(21);
    expect(body.lessons.perModule.find((m: any) => m.moduleId === "M09")).toEqual({
      moduleId: "M09",
      title: "Generative AI and LLM fundamentals",
      studied: 0,
      total: 37,
    });
    expect(body.practiceSets).toHaveLength(50);
    expect(body.practiceSets.filter((s: any) => s.moduleId === "M09").map((s: any) => [s.setId, s.totalItems, s.answeredItems])).toEqual([
      ["PS-M09-U1", 15, 0],
      ["PS-M09-U2", 10, 0],
      ["PS-M09-U3", 15, 0],
      ["PS-M09-U4", 11, 0],
    ]);
    expect(body.microtopics).toHaveLength(391);
    expect(body.microtopics.filter((m: any) => m.moduleId === "M06")).toHaveLength(9);
    expect(body.byState).toEqual({ NOT_STARTED: 391, LEARNING: 0, DEVELOPING: 0, MASTERED: 0, AUTOMATIC: 0 });
  });

  it("reflects studied lessons and answers", async () => {
    const t = await makeApp();
    await t.post("/api/lessons/M09-1.1/studied");
    await t.post("/api/lessons/M09-1.2/studied");
    await answerNext(t, "PS-M09-U1", { correct: true });
    await answerNext(t, "PS-M09-U1", { correct: false });
    const { body } = await t.get("/api/progress");
    expect(body.lessons.studied).toBe(2);
    expect(body.lessons.perModule.find((m: any) => m.moduleId === "M09")).toMatchObject({ studied: 2, total: 37 });
    expect(body.practiceSets.find((s: any) => s.setId === "PS-M09-U1")).toEqual({
      setId: "PS-M09-U1",
      moduleId: "M09",
      totalItems: 15,
      answeredItems: 2,
      attempts: 2,
      correctAttempts: 1,
    });
    expect(body.byState.NOT_STARTED).toBeLessThan(391);
  });
});

describe("GET /api/revision", () => {
  it("is empty before anything is studied", async () => {
    const t = await makeApp();
    expect((await t.get("/api/revision")).body).toEqual({ mode: "pilot_review", today: "2026-12-05", items: [] });
  });

  it("ranks only practised microtopics, lowest mastery first, and lists items as they fall due", async () => {
    const t = await makeApp();
    // IT-10001 (S2.A.1.04) wrong; IT-10002 (S2.A.1.02) right.
    await answerNext(t, "PS-M09-U1", { correct: false });
    await answerNext(t, "PS-M09-U1", { correct: true });
    const today = (await t.get("/api/revision")).body;
    expect(today.items.map((i: any) => i.microtopicId)).toEqual(["S2.A.1.04", "S2.A.1.02"]);
    expect(today.items.every((i: any) => i.dueItems.length === 0)).toBe(true);
    expect(today.items[0]).toMatchObject({ state: "LEARNING", lessonLink: { id: "M09-1.2", moduleId: "M09" } });

    t.advanceDays(1);
    const tomorrow = (await t.get("/api/revision")).body;
    expect(tomorrow.items[0].dueItems).toEqual([{ itemId: "IT-10001", dueDate: "2026-12-06", practiceSetId: "PS-M09-U1" }]);
    expect(tomorrow.items.find((i: any) => i.microtopicId === "S2.A.1.02").dueItems).toHaveLength(1);
  });

  it("compresses review intervals when EXAM_DATE is set", async () => {
    const t = await makeApp({ examDate: "2026-12-08" });
    for (let i = 0; i < 1; i++) await answerNext(t, "PS-M09-U1", { correct: true });
    const card = t.db.prepare("SELECT interval_days FROM review_schedule").get() as { interval_days: number };
    expect(card.interval_days).toBe(1);
  });
});

describe("flags and export", () => {
  it("records a flag with the item's status, hash and mode", async () => {
    const t = await makeApp();
    const { result } = await answerNext(t, "PS-M09-U1", { correct: false });
    const response = await t.post("/api/items/IT-10001/flags", { flag: "KEY_CHECK", note: "Key looks wrong", attemptId: result.attemptId });
    expect(response.body).toEqual({ flagId: 1, itemId: "IT-10001", flag: "KEY_CHECK", suspended: false });
    const row = t.db.prepare("SELECT * FROM item_flags").get() as any;
    expect(row).toMatchObject({ item_id: "IT-10001", item_status: "DRAFT_FOR_REVIEW", flag: "KEY_CHECK", note: "Key looks wrong", mode: "pilot_review", attempt_id: result.attemptId });
    const attempt = t.db.prepare("SELECT item_hash FROM attempts").get() as any;
    expect(row.item_hash).toBe(attempt.item_hash);
  });

  it("validates flags", async () => {
    const t = await makeApp();
    expect((await t.post("/api/items/IT-10001/flags", { flag: "OTHER" })).status).toBe(400);
    expect((await t.post("/api/items/IT-10001/flags", { flag: "OTHER", note: "   " })).status).toBe(400);
    expect((await t.post("/api/items/IT-10001/flags", { flag: "MEMORISED" })).status).toBe(400);
    expect((await t.post("/api/items/IT-99999/flags", { flag: "KEY_CHECK" })).status).toBe(404);
    expect((await t.post("/api/items/IT-10001/flags", { flag: "KEY_CHECK", attemptId: 42 })).status).toBe(400);
    expect((await t.post("/api/items/IT-10002/flags", { flag: "OTHER", note: "typo in option C" })).status).toBe(200);
  });

  it("exports every flag to pilot_review_feedback.csv in the data folder", async () => {
    const t = await makeApp();
    await t.post("/api/items/IT-10001/flags", { flag: "AMBIGUITY_REPORT", note: 'Options B and "E" overlap, both, seem right' });
    await t.post("/api/items/IT-10020/flags", { flag: "OTHER", note: "Typo\nin stem" });
    const { status, body } = await t.post("/api/flags/export");
    expect(status).toBe(200);
    expect(body).toEqual({ path: join(t.dataDir, FEEDBACK_FILE), rows: 2 });

    const text = readFileSync(body.path, "utf8");
    expect(text.charCodeAt(0)).toBe(0xfeff);
    const [header, ...rows] = parseCsv(text.slice(1));
    expect(header).toEqual([...FEEDBACK_COLUMNS]);
    const records = rows.map((r) => Object.fromEntries(header!.map((h, i) => [h, r[i]])));
    expect(records[0]).toMatchObject({
      flag_id: "1",
      item_id: "IT-10001",
      practice_set_id: "PS-M09-U1",
      set_position: "1",
      microtopic_id: "S2.A.1.04",
      lesson_ref: "pilot_learning_notes.md Lesson 1.2",
      item_status: "DRAFT_FOR_REVIEW",
      flag: "AMBIGUITY_REPORT",
      note: 'Options B and "E" overlap, both, seem right',
      mode: "pilot_review",
    });
    expect(records[0]!.item_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(records[1]).toMatchObject({ item_id: "IT-10020", flag: "OTHER", note: "Typo\nin stem" });
  });

  it("exports a header-only file when there are no flags", async () => {
    const t = await makeApp();
    const { body } = await t.post("/api/flags/export");
    expect(body.rows).toBe(0);
    expect(readFileSync(body.path, "utf8")).toBe(`﻿${FEEDBACK_COLUMNS.join(",")}\r\n`);
  });
});
