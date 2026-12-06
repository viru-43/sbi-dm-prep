import { describe, expect, it } from "vitest";
import { makeApp } from "./helpers.ts";

describe("GET /api/modules", () => {
  it("lists all 21 modules in recommended order, each with its units and lessons, none locked", async () => {
    const t = await makeApp({ mode: "production" });
    const { status, body } = await t.get("/api/modules");
    expect(status).toBe(200);
    expect(body.mode).toBe("production");
    expect(body.modules).toHaveLength(21);
    expect(body.modules.every((m: any) => m.locked === false && m.hasLessons === true)).toBe(true);
    const seqs = body.modules.map((m: any) => m.recommendedSeq);
    expect(seqs).toEqual([...seqs].sort((a: number, b: number) => a - b));

    const lessons = body.modules.flatMap((m: any) => m.units.flatMap((u: any) => u.lessons));
    expect(lessons).toHaveLength(377);
    expect(lessons.every((l: any) => l.locked === false && l.studied === false)).toBe(true);
    expect(new Set(lessons.map((l: any) => l.id)).size).toBe(377);
    expect(body.modules.flatMap((m: any) => m.units).filter((u: any) => u.practiceSet).length).toBe(50); // one per syllabus bullet

    const m09 = body.modules.find((m: any) => m.moduleId === "M09");
    expect(m09).toMatchObject({ pilot: true, microtopicCount: 29, contentStatus: ["PILOT_DRAFT_v1.1"] });
    expect(m09.units.map((u: any) => [u.unit, u.lessons.length, u.practiceSet?.setId ?? null])).toEqual([
      [0, 9, null],
      [1, 8, "PS-M09-U1"],
      [2, 7, "PS-M09-U2"],
      [3, 7, "PS-M09-U3"],
      [4, 6, "PS-M09-U4"],
    ]);
    expect(m09.units[1].title).toBe("Large Language Model concepts, prompts, context windows, parameters and model responses");

    const m01 = body.modules.find((m: any) => m.moduleId === "M01");
    expect(m01).toMatchObject({ pilot: false, microtopicCount: 36, contentStatus: ["MODULE_DRAFT_v1"] });
    expect(m01.units.map((u: any) => [u.unit, u.lessons.length, u.practiceSet])).toEqual([
      [1, 15, { setId: "PS-M01-U1", itemCount: 30 }],
      [2, 19, { setId: "PS-M01-U2", itemCount: 33 }],
    ]);
    expect(m01.units[0].lessons[0]).toMatchObject({ id: "M01-1.1", moduleId: "M01", ref: "Lesson 1.1", href: "/api/lessons/M01-1.1" });
  });

  it("shows lessons as studied once marked, per module", async () => {
    const t = await makeApp();
    await t.post("/api/lessons/M09-1.2/studied");
    const modules = (await t.get("/api/modules")).body.modules;
    const studied = modules.flatMap((m: any) => m.units.flatMap((u: any) => u.lessons)).filter((l: any) => l.studied);
    expect(studied.map((l: any) => l.id)).toEqual(["M09-1.2"]);
  });
});

describe("GET /api/lessons/:id", () => {
  it("returns a lesson with its microtopic, badge, body, neighbours and practice set", async () => {
    const t = await makeApp();
    const { status, body } = await t.get("/api/lessons/M09-1.2");
    expect(status).toBe(200);
    expect(body).toMatchObject({
      id: "M09-1.2",
      moduleId: "M09",
      number: "1.2",
      ref: "Lesson 1.2",
      kind: "lesson",
      unit: 1,
      microtopicId: "S2.A.1.04",
      badge: "EXPLICIT",
      studied: false,
      studiedAt: null,
      locked: false,
      previous: { id: "M09-1.1", ref: "Lesson 1.1" },
      next: { id: "M09-1.3", ref: "Lesson 1.3" },
      practiceSet: { setId: "PS-M09-U1", itemCount: 15 },
    });
    expect(body.bodyMarkdown.length).toBeGreaterThan(500);
  });

  it("returns bridge lessons, the first with no previous lesson and no practice set", async () => {
    const t = await makeApp();
    const { body } = await t.get("/api/lessons/M09-0.1");
    expect(body).toMatchObject({ ref: "Bridge 0.1", kind: "bridge", previous: null, practiceSet: null });
    expect((await t.get("/api/lessons/M09-0.3")).body.microtopicIds).toEqual(["S1.C.4.03", "S1.C.1.11"]);
  });

  it("keeps neighbours inside the module and gives each module's lesson 1.2 its own content", async () => {
    const t = await makeApp({ mode: "production" });
    const m06 = (await t.get("/api/lessons/M06-1.2")).body;
    expect(m06).toMatchObject({ moduleId: "M06", microtopicId: "S1.B.4.01", previous: { id: "M06-1.1" }, practiceSet: { setId: "PS-M06-U1", itemCount: 18 } });
    expect(m06.bodyMarkdown).not.toBe((await t.get("/api/lessons/M09-1.2")).body.bodyMarkdown);
    expect((await t.get("/api/lessons/M01-1.1")).body.previous).toBeNull();
    expect((await t.get("/api/lessons/M06-1.8")).body.next).toBeNull();
  });

  it("opens every lesson of every module without studying earlier ones", async () => {
    const t = await makeApp({ mode: "production" });
    for (const lesson of t.content.lessons) {
      const { status, body } = await t.get(`/api/lessons/${lesson.key}`);
      expect(status, lesson.key).toBe(200);
      expect(body.locked).toBe(false);
    }
  });

  it("returns 404 for an unknown or unscoped lesson", async () => {
    const t = await makeApp();
    expect(await t.get("/api/lessons/M09-9.9")).toEqual({ status: 404, body: { error: "no lesson M09-9.9" } });
    expect((await t.get("/api/lessons/1.2")).status).toBe(404);
  });
});

describe("POST /api/lessons/:id/studied", () => {
  it("records the lesson once and keeps the first time on repeat", async () => {
    const t = await makeApp();
    const first = await t.post("/api/lessons/M09-1.1/studied");
    expect(first.body).toEqual({ lessonId: "M09-1.1", moduleId: "M09", ref: "Lesson 1.1", studiedAt: first.body.studiedAt, alreadyStudied: false });
    t.advanceDays(1);
    const second = await t.post("/api/lessons/M09-1.1/studied");
    expect(second.body).toMatchObject({ alreadyStudied: true, studiedAt: first.body.studiedAt });
    expect((await t.get("/api/lessons/M09-1.1")).body).toMatchObject({ studied: true, studiedAt: first.body.studiedAt });
    expect(t.db.prepare("SELECT COUNT(*) AS n FROM lesson_progress").get()).toEqual({ n: 1 });
  });

  it("keeps the same lesson number in two modules apart", async () => {
    const t = await makeApp();
    await t.post("/api/lessons/M06-1.1/studied");
    expect((await t.get("/api/lessons/M06-1.1")).body.studied).toBe(true);
    expect((await t.get("/api/lessons/M09-1.1")).body.studied).toBe(false);
  });

  it("returns 404 for an unknown lesson", async () => {
    const t = await makeApp();
    expect((await t.post("/api/lessons/M09-0.0/studied")).status).toBe(404);
  });
});
