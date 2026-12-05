import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { vi } from "vitest";
import type { AnswerRequest, AnswerResult, Api, LessonDetail, Meta, Mode, NextQuestion, Question, UnitDetail } from "../src/api.ts";
import { App } from "../src/App.tsx";

export function makeMeta(mode: Mode = "pilot_review"): Meta {
  return {
    mode,
    today: "2026-12-05",
    examDate: null,
    pilotModuleId: "M09",
    serving: { allowedOptionCounts: [4, 5], defaultOptionCount: 5, approvedStatus: "APPROVED" },
    timing: { fastSeconds: 30, confidentSeconds: 75 },
    confidence: ["sure", "unsure", "guess"],
    errorTags: [
      { tag: "CONCEPT_GAP", action: "re-teach + 3 new items in 48h" },
      { tag: "MISREAD_QUESTION", action: "slow-read drill" },
    ],
    flags: [
      { flag: "KEY_CHECK", description: "the key may be wrong", noteRequired: false },
      { flag: "AMBIGUITY_REPORT", description: "two options look right", noteRequired: false },
      { flag: "OTHER", description: "Anything else about the item (a note is required).", noteRequired: true },
    ],
  };
}

const link = (id: string, title: string) => ({ id, ref: id.startsWith("0.") ? `Bridge ${id}` : `Lesson ${id}`, title, href: `/api/lessons/${id}` });

export const OPTIONS = ["Alpha", "Beta", "Gamma", "Delta", "Epsilon"];

export function makeQuestion(itemId: string, position: number, optionCount = 5, label: string | null = "DRAFT_FOR_REVIEW"): Question {
  return {
    mode: "pilot_review",
    setId: "PS-M09-U1",
    itemId,
    position,
    total: 15,
    stem: `Stem of **${itemId}**`,
    options: OPTIONS.slice(0, optionCount),
    optionCount,
    label,
    lessonLink: link("1.2", "Model size"),
    counts: { total: 15, answered: position - 1, suspended: 0, notServable: 0 },
  };
}

export function answerFor(body: AnswerRequest, attemptId = 1): AnswerResult {
  const correct = body.chosen === 0;
  return {
    attemptId,
    itemId: body.itemId,
    activity: body.activity,
    correct,
    recognisedAfterReveal: false,
    chosen: body.chosen,
    answerIndex: 0,
    correctOption: "Alpha",
    explanation: "Alpha is right because of `[FACT · SRC-107]` reasons.",
    chosenRationale: correct ? null : "That option confuses size with quality.",
    lessonLink: link("1.2", "Model size"),
    label: "DRAFT_FOR_REVIEW",
    grade: correct ? 4 : 0,
    needsErrorTag: !correct,
    nextReviewDue: "2026-12-06",
    mastery: { microtopicId: "S2.A.1.04", state: "LEARNING", pMastery: 0.42 },
  };
}

export function makeUnit(unit: number): UnitDetail {
  const lessons =
    unit === 0
      ? [
          { ...link("0.1", "Learning from data"), microtopicIds: ["S1.C.1.01"], badge: "EXPLICIT", studied: false, locked: false as const },
          { ...link("0.2", "Training"), microtopicIds: ["S1.C.4.03"], badge: "IMPLIED", studied: false, locked: false as const },
        ]
      : [
          { ...link("1.1", "What an LLM is"), microtopicIds: ["S2.A.1.01"], badge: "EXPLICIT", studied: true, locked: false as const },
          { ...link("1.2", "Model size"), microtopicIds: ["S2.A.1.04"], badge: "IMPLIED", studied: false, locked: false as const },
        ];
  return {
    unit,
    title: unit === 0 ? "Foundations bridge" : "Large Language Model concepts (S2.A.1)",
    officialBulletId: unit === 0 ? null : "S2.A.1",
    preamble: unit === 0 ? "Bridge preamble." : "",
    intro: unit === 0 ? [] : [{ title: "The big picture", bodyMarkdown: "Big picture body.", headingLine: 250, endLine: 260 }],
    closing: [{ title: `Unit ${unit} revision summary`, bodyMarkdown: "Summary body.", headingLine: 400, endLine: 410 }],
    lessons,
    studiedLessons: lessons.filter((l) => l.studied).length,
    practiceSet: unit === 0 ? null : { setId: "PS-M09-U1", itemCount: 15, locked: false },
    previousUnit: unit === 0 ? null : 0,
    nextUnit: unit === 0 ? 1 : null,
  };
}

export function makeLesson(id: string): LessonDetail {
  const unit = Number(id.split(".")[0]);
  const lessons = makeUnit(unit).lessons;
  const index = lessons.findIndex((l) => l.id === id);
  return {
    ...link(id, lessons[index]!.title),
    kind: unit === 0 ? "bridge" : "lesson",
    unit,
    microtopicId: lessons[index]!.microtopicIds[0]!,
    microtopicIds: lessons[index]!.microtopicIds,
    badge: lessons[index]!.badge,
    badges: [lessons[index]!.badge],
    tags: ["P1", "max L3"],
    heading: `### ${id}`,
    bodyMarkdown: [
      "#### What to learn",
      "",
      "`[EXPLANATION]` Body text of the lesson.",
      "",
      "| Term | Meaning |",
      "|---|---|",
      "| Token | A piece of text |",
      "",
      "```python",
      "print('hi')",
      "```",
    ].join("\n"),
    studied: lessons[index]!.studied,
    studiedAt: lessons[index]!.studied ? "2026-12-04T09:00:00.000Z" : null,
    locked: false,
    previous: index > 0 ? link(lessons[index - 1]!.id, lessons[index - 1]!.title) : null,
    next: index < lessons.length - 1 ? link(lessons[index + 1]!.id, lessons[index + 1]!.title) : null,
    practiceSet: unit === 0 ? null : { setId: "PS-M09-U1", itemCount: 15 },
  };
}

export type FakeApi = { [K in keyof Api]: ReturnType<typeof vi.fn> & Api[K] };

/** An Api whose methods are spies with sensible defaults. */
export function fakeApi(mode: Mode = "pilot_review", overrides: Partial<Api> = {}): FakeApi {
  let served = 0;
  const queue = ["IT-10001", "IT-10002"];
  const base: Api = {
    meta: async () => makeMeta(mode),
    modules: async () => ({
      mode,
      modules: [
        { moduleId: "M07", title: "Machine learning", canonicalSeq: 7, recommendedSeq: 1, microtopicCount: 20, contentStatus: ["PLANNED"], hasLessons: false, locked: false, units: [] },
        {
          moduleId: "M09",
          title: "Generative AI and LLM Fundamentals",
          canonicalSeq: 9,
          recommendedSeq: 2,
          microtopicCount: 29,
          contentStatus: ["PILOT"],
          hasLessons: true,
          locked: false,
          units: [0, 1].map((u) => {
            const unit = makeUnit(u);
            return { unit: u, title: unit.title, officialBulletId: unit.officialBulletId, lessons: unit.lessons, practiceSet: unit.practiceSet };
          }),
        },
      ],
    }),
    moduleNotes: async (moduleId) => ({
      moduleId,
      title: "Module M09: Generative AI",
      preamble: "Preamble.",
      before: [{ title: "How to use these notes", bodyMarkdown: "### Label legend\n\n| Label | Meaning |\n|---|---|\n| `[FACT · SRC-xxx]` | Sourced |", headingLine: 11, endLine: 47 }],
      after: [{ title: "Module M09 final revision sheet (one page)", bodyMarkdown: "Final sheet.", headingLine: 1729, endLine: 1755 }],
      units: [
        { unit: 0, title: "Foundations bridge" },
        { unit: 1, title: "Concepts" },
      ],
    }),
    unit: async (unit) => makeUnit(unit),
    lesson: async (id) => makeLesson(id),
    markStudied: async (id) => ({ lessonId: id, studiedAt: "2026-12-05T10:00:00.000Z", alreadyStudied: false }),
    nextQuestion: async (_setId, options): Promise<NextQuestion> => {
      const itemId = queue[served];
      if (!itemId) return { done: true, mode, setId: "PS-M09-U1", reason: "all items answered", counts: { total: 2, answered: 2, suspended: 0, notServable: 0 } };
      return { done: false, ...makeQuestion(itemId, served + 1, options) };
    },
    itemQuestion: async (itemId, options) => makeQuestion(itemId, 3, options),
    answer: async (body) => {
      served++;
      return answerFor(body, served);
    },
    tagMistake: async (attemptId, errorTag) => ({ attemptId, errorTag, action: "re-teach + 3 new items in 48h", alreadyTagged: false, tags: [errorTag] }),
    setRecognised: async (attemptId, recognised) => ({ attemptId, recognised, grade: recognised ? 1 : 0, nextReviewDue: "2026-12-06", needsErrorTag: true }),
    progress: async () => ({
      mode,
      today: "2026-12-05",
      lessons: { studied: 1, total: 4, perUnit: [{ unit: 0, studied: 0, total: 2 }, { unit: 1, studied: 1, total: 2 }] },
      practiceSets: [{ setId: "PS-M09-U1", totalItems: 15, answeredItems: 2, attempts: 2, correctAttempts: 1 }],
      microtopics: [
        { microtopicId: "S2.A.1.04", title: "Model size", state: "LEARNING", pMastery: 0.2, attempts: 1 },
        { microtopicId: "S2.A.1.02", title: "Prompts", state: "DEVELOPING", pMastery: 0.7, attempts: 1 },
        { microtopicId: "S2.A.1.03", title: "Context windows", state: "NOT_STARTED", pMastery: 0.25, attempts: 0 },
      ],
      byState: { NOT_STARTED: 1, LEARNING: 1, DEVELOPING: 1, MASTERED: 0, AUTOMATIC: 0 },
    }),
    revision: async () => ({
      mode,
      today: "2026-12-05",
      items: [
        { microtopicId: "S2.A.1.04", title: "Model size", priority: 1.25, state: "LEARNING", pMastery: 0.2, dueItems: [], lessonLink: link("1.2", "Model size") },
        { microtopicId: "S2.A.1.02", title: "Prompts", priority: 0.5, state: "DEVELOPING", pMastery: 0.7, dueItems: [], lessonLink: link("1.1", "What an LLM is") },
      ],
    }),
    mistakes: async (tag) => ({
      mode,
      tag: tag ?? null,
      counts: { CONCEPT_GAP: 1, MISREAD_QUESTION: 0 },
      items: [
        {
          attemptId: 7,
          itemId: "IT-10001",
          microtopicId: "S2.A.1.04",
          microtopicTitle: "Model size",
          practiceSetId: "PS-M09-U1",
          activity: "topic_practice",
          at: "2026-12-05T10:00:00.000Z",
          studyDate: "2026-12-05",
          seconds: 41.2,
          confidence: "sure",
          grade: 0,
          recognisedAfterReveal: false,
          itemStatus: "DRAFT_FOR_REVIEW",
          stem: "Mistake stem",
          chosenOption: "Beta",
          correctOption: "Alpha",
          chosenRationale: "Beta confuses size with quality.",
          explanation: "Alpha explanation.",
          tags: [{ tag: "CONCEPT_GAP", action: "re-teach + 3 new items in 48h" }],
          lessonLink: link("1.2", "Model size"),
        },
      ],
    }),
    flag: async (itemId, body) => ({ flagId: 1, itemId, flag: body.flag, suspended: body.flag === "AMBIGUITY_REPORT" }),
    exportFlags: async () => ({ path: "C:/data/pilot_review_feedback.csv", rows: 2 }),
    ...overrides,
  };
  return Object.fromEntries(Object.entries(base).map(([k, fn]) => [k, vi.fn(fn as (...args: unknown[]) => unknown)])) as unknown as FakeApi;
}

export function renderApp(path: string, api: Api, startupRetry = { attempts: 0, delayMs: 0 }) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App api={api} startupRetry={startupRetry} />
    </MemoryRouter>,
  );
}
