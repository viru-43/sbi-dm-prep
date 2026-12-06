// Types and client for the app/server API. The web app never sees an answer key before an answer is submitted.

export type Mode = "production" | "pilot_review";
export type Confidence = "sure" | "unsure" | "guess";
export type AnswerActivity = "topic_practice" | "srs_review";
export type MasteryState = "NOT_STARTED" | "LEARNING" | "DEVELOPING" | "MASTERED" | "AUTOMATIC";

export interface LessonLink {
  /** Unique across modules: "M06-1.2". */
  readonly id: string;
  readonly moduleId: string;
  readonly ref: string;
  readonly title: string;
  readonly href: string;
}

export interface Meta {
  readonly mode: Mode;
  readonly today: string;
  readonly examDate: string | null;
  readonly pilotModuleId: string;
  readonly serving: { readonly allowedOptionCounts: readonly number[]; readonly defaultOptionCount: number; readonly approvedStatus: string };
  readonly timing: { readonly fastSeconds: number; readonly confidentSeconds: number };
  readonly confidence: readonly Confidence[];
  readonly errorTags: readonly { readonly tag: string; readonly action: string | null }[];
  readonly flags: readonly { readonly flag: string; readonly description: string; readonly noteRequired: boolean }[];
}

export interface LessonSummary extends LessonLink {
  readonly microtopicIds: readonly string[];
  readonly badge: string;
  readonly badges?: readonly string[];
  readonly tags?: readonly string[];
  readonly studied: boolean;
  readonly locked: false;
}

export interface PracticeSetRef {
  readonly setId: string;
  readonly itemCount: number;
}

export interface ModuleSummary {
  readonly moduleId: string;
  readonly title: string;
  readonly canonicalSeq: number;
  readonly recommendedSeq: number;
  readonly microtopicCount: number;
  readonly contentStatus: readonly string[];
  /** The pilot module (M09), whose draft items pilot_review mode serves. */
  readonly pilot: boolean;
  readonly hasLessons: boolean;
  readonly locked: false;
  readonly units: readonly {
    readonly unit: number;
    readonly title: string;
    readonly officialBulletId: string | null;
    readonly lessons: readonly LessonSummary[];
    readonly practiceSet: PracticeSetRef | null;
  }[];
}

export interface NoteSection {
  readonly title: string;
  readonly bodyMarkdown: string;
  readonly headingLine: number;
  readonly endLine: number;
}

export interface ModuleNotes {
  readonly moduleId: string;
  readonly title: string;
  readonly preamble: string;
  readonly before: readonly NoteSection[];
  readonly after: readonly NoteSection[];
  readonly units: readonly { readonly unit: number; readonly title: string }[];
}

export interface UnitDetail {
  readonly moduleId: string;
  readonly moduleTitle: string;
  readonly unit: number;
  readonly title: string;
  readonly officialBulletId: string | null;
  readonly preamble: string;
  readonly intro: readonly NoteSection[];
  readonly closing: readonly NoteSection[];
  readonly lessons: readonly LessonSummary[];
  readonly studiedLessons: number;
  readonly practiceSet: (PracticeSetRef & { readonly locked: false }) | null;
  readonly previousUnit: number | null;
  readonly nextUnit: number | null;
}

export interface LessonDetail extends LessonLink {
  readonly kind: "bridge" | "lesson";
  /** The lesson number within its module: "1.2". */
  readonly number: string;
  readonly unit: number;
  readonly microtopicId: string;
  readonly microtopicIds: readonly string[];
  readonly badge: string;
  readonly badges: readonly string[];
  readonly tags: readonly string[];
  readonly heading: string;
  readonly bodyMarkdown: string;
  readonly studied: boolean;
  readonly studiedAt: string | null;
  readonly locked: false;
  readonly previous: LessonLink | null;
  readonly next: LessonLink | null;
  readonly practiceSet: PracticeSetRef | null;
}

export interface SetCounts {
  readonly total: number;
  readonly answered: number;
  readonly suspended: number;
  readonly notServable: number;
}

export interface Question {
  readonly mode: Mode;
  readonly setId: string;
  readonly itemId: string;
  readonly position: number;
  readonly total: number;
  readonly stem: string;
  readonly options: readonly string[];
  readonly optionCount: number;
  /** Not null for draft content: must be shown on screen. */
  readonly label: string | null;
  readonly lessonLink: LessonLink;
  readonly counts?: SetCounts;
  readonly dueDate?: string | null;
}

export type NextQuestion =
  | ({ readonly done: false } & Question)
  | { readonly done: true; readonly mode: Mode; readonly setId: string; readonly reason: string; readonly counts: SetCounts };

export interface AnswerRequest {
  readonly itemId: string;
  readonly chosen: number;
  readonly optionsServed: number;
  readonly seconds: number;
  readonly confidence: Confidence;
  readonly activity: AnswerActivity;
}

export interface AnswerResult {
  readonly attemptId: number;
  readonly itemId: string;
  readonly activity: AnswerActivity;
  readonly correct: boolean;
  readonly recognisedAfterReveal: boolean;
  readonly chosen: number;
  readonly answerIndex: number;
  readonly correctOption: string;
  readonly explanation: string;
  readonly chosenRationale: string | null;
  readonly lessonLink: LessonLink;
  readonly label: string | null;
  readonly grade: number;
  readonly needsErrorTag: boolean;
  readonly nextReviewDue: string;
  readonly mastery: { readonly microtopicId: string; readonly state: MasteryState; readonly pMastery: number };
}

export interface RecognisedResult {
  readonly attemptId: number;
  readonly recognised: boolean;
  readonly grade: number;
  readonly nextReviewDue: string;
  readonly needsErrorTag: boolean;
}

export interface TagResult {
  readonly attemptId: number;
  readonly errorTag: string;
  readonly action: string;
  readonly alreadyTagged: boolean;
  readonly tags: readonly string[];
}

export interface MicrotopicProgress {
  readonly moduleId: string;
  readonly microtopicId: string;
  readonly title: string;
  readonly state: MasteryState;
  readonly pMastery: number;
  readonly attempts: number;
}

export interface Progress {
  readonly mode: Mode;
  readonly today: string;
  readonly lessons: {
    readonly studied: number;
    readonly total: number;
    readonly perModule: readonly { readonly moduleId: string; readonly title: string; readonly studied: number; readonly total: number }[];
  };
  readonly practiceSets: readonly {
    readonly setId: string;
    readonly moduleId: string;
    readonly totalItems: number;
    readonly answeredItems: number;
    readonly attempts: number;
    readonly correctAttempts: number;
  }[];
  readonly microtopics: readonly MicrotopicProgress[];
  readonly byState: Readonly<Record<MasteryState, number>>;
}

export interface RevisionEntry {
  readonly microtopicId: string;
  readonly title: string;
  readonly priority: number | null;
  readonly state: MasteryState;
  readonly pMastery: number;
  readonly dueItems: readonly { readonly itemId: string; readonly dueDate: string; readonly practiceSetId: string }[];
  readonly lessonLink: LessonLink | null;
}

export interface Revision {
  readonly mode: Mode;
  readonly today: string;
  readonly items: readonly RevisionEntry[];
}

export interface MistakeEntry {
  readonly attemptId: number;
  readonly itemId: string;
  readonly microtopicId: string;
  readonly microtopicTitle: string;
  readonly practiceSetId: string | null;
  readonly activity: string;
  readonly at: string;
  readonly studyDate: string;
  readonly seconds: number;
  readonly confidence: string;
  readonly grade: number;
  readonly recognisedAfterReveal: boolean;
  readonly itemStatus: string;
  readonly stem: string | null;
  readonly chosenOption: string | null;
  readonly correctOption: string | null;
  readonly chosenRationale: string | null;
  readonly explanation: string | null;
  readonly tags: readonly { readonly tag: string; readonly action: string | null }[];
  readonly lessonLink: LessonLink | null;
}

export interface Mistakes {
  readonly mode: Mode;
  readonly tag: string | null;
  readonly counts: Readonly<Record<string, number>>;
  readonly items: readonly MistakeEntry[];
}

export interface FlagRequest {
  readonly flag: string;
  readonly note?: string;
  readonly attemptId?: number;
}

export interface FlagResult {
  readonly flagId: number;
  readonly itemId: string;
  readonly flag: string;
  readonly suspended: boolean;
}

export interface Api {
  meta(): Promise<Meta>;
  modules(): Promise<{ readonly mode: Mode; readonly modules: readonly ModuleSummary[] }>;
  moduleNotes(moduleId: string): Promise<ModuleNotes>;
  unit(moduleId: string, unit: number): Promise<UnitDetail>;
  lesson(id: string): Promise<LessonDetail>;
  markStudied(id: string): Promise<{ readonly lessonId: string; readonly studiedAt: string; readonly alreadyStudied: boolean }>;
  nextQuestion(setId: string, options: number): Promise<NextQuestion>;
  itemQuestion(itemId: string, options: number): Promise<Question>;
  answer(body: AnswerRequest): Promise<AnswerResult>;
  tagMistake(attemptId: number, errorTag: string): Promise<TagResult>;
  setRecognised(attemptId: number, recognised: boolean): Promise<RecognisedResult>;
  progress(): Promise<Progress>;
  revision(): Promise<Revision>;
  mistakes(tag?: string): Promise<Mistakes>;
  flag(itemId: string, body: FlagRequest): Promise<FlagResult>;
  exportFlags(): Promise<{ readonly path: string; readonly rows: number }>;
}

export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

/** The client for the real server. In development Vite proxies /api to it. */
export function httpApi(base = "", fetchImpl: typeof fetch = (...args) => fetch(...args)): Api {
  const call = async <T>(method: string, path: string, body?: unknown): Promise<T> => {
    const init: RequestInit = { method, headers: { accept: "application/json" } };
    if (body !== undefined) {
      init.body = JSON.stringify(body);
      init.headers = { ...init.headers, "content-type": "application/json" };
    }
    const response = await fetchImpl(`${base}${path}`, init);
    const text = await response.text();
    let data: unknown = null;
    try {
      data = text === "" ? null : JSON.parse(text);
    } catch {
      data = text;
    }
    if (!response.ok) {
      const record = (data ?? {}) as { error?: unknown; reason?: unknown; issues?: unknown };
      const parts = [typeof record.error === "string" ? record.error : `HTTP ${response.status}`];
      if (typeof record.reason === "string") parts.push(record.reason);
      if (Array.isArray(record.issues)) parts.push(record.issues.join("; "));
      throw new ApiError(response.status, parts.join(": "), data);
    }
    return data as T;
  };
  const enc = encodeURIComponent;
  return {
    meta: () => call("GET", "/api/meta"),
    modules: () => call("GET", "/api/modules"),
    moduleNotes: (moduleId) => call("GET", `/api/modules/${enc(moduleId)}/notes`),
    unit: (moduleId, unit) => call("GET", `/api/modules/${enc(moduleId)}/units/${unit}`),
    lesson: (id) => call("GET", `/api/lessons/${enc(id)}`),
    markStudied: (id) => call("POST", `/api/lessons/${enc(id)}/studied`, {}),
    nextQuestion: (setId, options) => call("GET", `/api/practice-sets/${enc(setId)}/next?options=${options}`),
    itemQuestion: (itemId, options) => call("GET", `/api/items/${enc(itemId)}/question?options=${options}`),
    answer: (body) => call("POST", "/api/answers", body),
    tagMistake: (attemptId, errorTag) => call("POST", `/api/attempts/${attemptId}/mistakes`, { errorTag }),
    setRecognised: (attemptId, recognised) => call("PATCH", `/api/attempts/${attemptId}/recognised`, { recognised }),
    progress: () => call("GET", "/api/progress"),
    revision: () => call("GET", "/api/revision"),
    mistakes: (tag) => call("GET", tag ? `/api/mistakes?tag=${enc(tag)}` : "/api/mistakes"),
    flag: (itemId, body) => call("POST", `/api/items/${enc(itemId)}/flags`, body),
    exportFlags: () => call("POST", "/api/flags/export", {}),
  };
}

/** The web route for a lesson link from the API. */
export const lessonPath = (link: { readonly id: string }) => `/lessons/${link.id}`;

/** The web route for a unit of a module. */
export const unitPath = (moduleId: string, unit: number) => `/modules/${moduleId}/units/${unit}`;
