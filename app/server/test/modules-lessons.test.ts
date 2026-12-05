import { describe, expect, it } from "vitest";
import { makeApp } from "./helpers.ts";

describe("GET /api/modules", () => {
  it("lists all 21 modules in recommended order, none locked, with M09's units and lessons", async () => {
    const t = await makeApp({ mode: "production" });
    const { status, body } = await t.get("/api/modules");
    expect(status).toBe(200);
    expect(body.mode).toBe("production");
    expect(body.modules).toHaveLength(21);
    expect(body.modules.every((m: any) => m.locked === false)).toBe(true);
    const seqs = body.modules.map((m: any) => m.recommendedSeq);
    expect(seqs).toEqual([...seqs].sort((a: number, b: number) => a - b));

    const m09 = body.modules.find((m: any) => m.moduleId === "M09");
    expect(m09).toMatchObject({ hasLessons: true, microtopicCount: 29, contentStatus: ["PILOT_DRAFT_v1.1"] });
    expect(m09.units.map((u: any) => [u.unit, u.lessons.length, u.practiceSet?.setId ?? null])).toEqual([
      [0, 9, null],
      [1, 8, "PS-M09-U1"],
      [2, 7, "PS-M09-U2"],
      [3, 7, "PS-M09-U3"],
      [4, 6, "PS-M09-U4"],
    ]);
    expect(m09.units[1].title).toBe("Large Language Model concepts, prompts, context windows, parameters and model responses");
    expect(m09.units.flatMap((u: any) => u.lessons).every((l: any) => l.locked === false && l.studied === false)).toBe(true);

    const m01 = body.modules.find((m: any) => m.moduleId === "M01");
    expect(m01).toMatchObject({ hasLessons: false, units: [], contentStatus: ["PLANNED"], locked: false });
  });

  it("shows lessons as studied once marked", async () => {
    const t = await makeApp();
    await t.post("/api/lessons/1.2/studied");
    const m09 = (await t.get("/api/modules")).body.modules.find((m: any) => m.moduleId === "M09");
    const lesson = m09.units[1].lessons.find((l: any) => l.id === "1.2");
    expect(lesson.studied).toBe(true);
  });
});

describe("GET /api/lessons/:id", () => {
  it("returns a lesson with its microtopic, badge, body, neighbours and practice set", async () => {
    const t = await makeApp();
    const { status, body } = await t.get("/api/lessons/1.2");
    expect(status).toBe(200);
    expect(body).toMatchObject({
      id: "1.2",
      ref: "Lesson 1.2",
      kind: "lesson",
      unit: 1,
      microtopicId: "S2.A.1.04",
      badge: "EXPLICIT",
      studied: false,
      studiedAt: null,
      locked: false,
      previous: { id: "1.1", ref: "Lesson 1.1" },
      next: { id: "1.3", ref: "Lesson 1.3" },
      practiceSet: { setId: "PS-M09-U1", itemCount: 15 },
    });
    expect(body.bodyMarkdown.length).toBeGreaterThan(500);
  });

  it("returns bridge lessons, the first with no previous lesson and no practice set", async () => {
    const t = await makeApp();
    const { body } = await t.get("/api/lessons/0.1");
    expect(body).toMatchObject({ ref: "Bridge 0.1", kind: "bridge", previous: null, practiceSet: null });
    expect((await t.get("/api/lessons/0.3")).body.microtopicIds).toEqual(["S1.C.4.03", "S1.C.1.11"]);
  });

  it("opens any lesson without studying earlier ones", async () => {
    const t = await makeApp({ mode: "production" });
    expect((await t.get("/api/lessons/4.6")).status).toBe(200);
  });

  it("returns 404 for an unknown lesson", async () => {
    const t = await makeApp();
    expect(await t.get("/api/lessons/9.9")).toEqual({ status: 404, body: { error: "no lesson 9.9" } });
  });
});

describe("POST /api/lessons/:id/studied", () => {
  it("records the lesson once and keeps the first time on repeat", async () => {
    const t = await makeApp();
    const first = await t.post("/api/lessons/1.1/studied");
    expect(first.body).toEqual({ lessonId: "1.1", ref: "Lesson 1.1", studiedAt: first.body.studiedAt, alreadyStudied: false });
    t.advanceDays(1);
    const second = await t.post("/api/lessons/1.1/studied");
    expect(second.body).toMatchObject({ alreadyStudied: true, studiedAt: first.body.studiedAt });
    expect((await t.get("/api/lessons/1.1")).body).toMatchObject({ studied: true, studiedAt: first.body.studiedAt });
    expect(t.db.prepare("SELECT COUNT(*) AS n FROM lesson_progress").get()).toEqual({ n: 1 });
  });

  it("returns 404 for an unknown lesson", async () => {
    const t = await makeApp();
    expect((await t.post("/api/lessons/0.0/studied")).status).toBe(404);
  });
});
