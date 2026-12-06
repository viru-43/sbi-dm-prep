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

/** A lesson link as the API sends it: keyed "M09-1.2", with the module. */
export const link = (number: string, title: string, moduleId = "M09") => ({
  id: `${moduleId}-${number}`,
  moduleId,
  ref: number.startsWith("0.") ? `Bridge ${number}` : `Lesson ${number}`,
  title,
  href: `/api/lessons/${moduleId}-${number}`,
});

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

export function makeUnit(unit: number, moduleId = "M09"): UnitDetail {
  if (moduleId === "M07") return makeM07Unit();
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
    moduleId: "M09",
    moduleTitle: "Generative AI and LLM fundamentals",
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

/** M07 unit 1: one lesson, whose body holds an optional box with the badge left out. */
export function makeM07Unit(): UnitDetail {
  const lessons = [{ ...link("1.1", "Learning from data", "M07"), microtopicIds: ["S1.C.1.01"], badge: "EXPLICIT", studied: false, locked: false as const }];
  return {
    moduleId: "M07",
    moduleTitle: "Machine learning",
    unit: 1,
    title: "Machine learning concepts (S1.C.1)",
    officialBulletId: "S1.C.1",
    preamble: "",
    intro: [],
    closing: [],
    lessons,
    studiedLessons: 0,
    practiceSet: { setId: "PS-M07-U1", itemCount: 30, locked: false },
    previousUnit: null,
    nextUnit: null,
  };
}

export const ENRICHMENT_BOX = [
  "> **Optional · Beyond syllabus · S1.C.1.12 · Graph learning** · P4 · recognition only (max L2)",
  ">",
  "> Box body text.",
].join("\n");

export function makeLesson(key: string): LessonDetail {
  const [moduleId, id] = key.split("-") as [string, string];
  const unit = Number(id.split(".")[0]);
  const lessons = makeUnit(unit, moduleId).lessons;
  const index = lessons.findIndex((l) => l.id === key);
  if (index < 0) throw new Error(`no lesson ${key}`);
  return {
    ...link(id, lessons[index]!.title, moduleId),
    kind: unit === 0 ? "bridge" : "lesson",
    number: id,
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
      ...(moduleId === "M07" ? ["", ENRICHMENT_BOX] : []),
    ].join("\n"),
    studied: lessons[index]!.studied,
    studiedAt: lessons[index]!.studied ? "2026-12-04T09:00:00.000Z" : null,
    locked: false,
    previous: index > 0 ? link(lessons[index - 1]!.id.split("-")[1]!, lessons[index - 1]!.title, moduleId) : null,
    next: index < lessons.length - 1 ? link(lessons[index + 1]!.id.split("-")[1]!, lessons[index + 1]!.title, moduleId) : null,
    practiceSet: unit === 0 ? null : moduleId === "M07" ? { setId: "PS-M07-U1", itemCount: 30 } : { setId: "PS-M09-U1", itemCount: 15 },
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
        {
          moduleId: "M07",
          title: "Machine learning",
          canonicalSeq: 7,
          recommendedSeq: 1,
          microtopicCount: 30,
          contentStatus: ["MODULE_DRAFT_v1"],
          pilot: false,
          hasLessons: true,
          locked: false,
          units: [makeM07Unit()].map((unit) => ({ unit: 1, title: unit.title, officialBulletId: unit.officialBulletId, lessons: unit.lessons, practiceSet: unit.practiceSet })),
        },
        {
          moduleId: "M09",
          title: "Generative AI and LLM Fundamentals",
          canonicalSeq: 9,
          recommendedSeq: 2,
          microtopicCount: 29,
          contentStatus: ["PILOT"],
          pilot: true,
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
    unit: async (moduleId, unit) => makeUnit(unit, moduleId),
    lesson: async (key) => makeLesson(key),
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
      lessons: {
        studied: 1,
        total: 5,
        perModule: [
          { moduleId: "M07", title: "Machine learning", studied: 0, total: 1 },
          { moduleId: "M09", title: "Generative AI and LLM fundamentals", studied: 1, total: 4 },
        ],
      },
      practiceSets: [
        { setId: "PS-M07-U1", moduleId: "M07", totalItems: 30, answeredItems: 0, attempts: 0, correctAttempts: 0 },
        { setId: "PS-M09-U1", moduleId: "M09", totalItems: 15, answeredItems: 2, attempts: 2, correctAttempts: 1 },
      ],
      microtopics: [
        { moduleId: "M07", microtopicId: "S1.C.1.01", title: "Learning from data", state: "NOT_STARTED", pMastery: 0.25, attempts: 0 },
        { moduleId: "M09", microtopicId: "S2.A.1.04", title: "Model size", state: "LEARNING", pMastery: 0.2, attempts: 1 },
        { moduleId: "M09", microtopicId: "S2.A.1.02", title: "Prompts", state: "DEVELOPING", pMastery: 0.7, attempts: 1 },
        { moduleId: "M09", microtopicId: "S2.A.1.03", title: "Context windows", state: "NOT_STARTED", pMastery: 0.25, attempts: 0 },
      ],
      byState: { NOT_STARTED: 2, LEARNING: 1, DEVELOPING: 1, MASTERED: 0, AUTOMATIC: 0 },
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
