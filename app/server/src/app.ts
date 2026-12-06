import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { DatabaseSync } from "node:sqlite";
import Fastify, { type FastifyInstance } from "fastify";
import { z } from "zod";
import {
  activityCounts,
  dynamicPriority,
  effectivePMastery,
  gradeResponse,
  isServable,
  itemHash,
  LESSON_REF,
  type LoadedContent,
  masteryState,
  type ModuleLesson,
  newCard,
  rankRevision,
  type ReviewCard,
  scheduleReview,
  serveItem,
  type Servability,
  type ServingMode,
  type StudyItem,
  type StudyModule,
  toCsv,
  updateMastery,
  withReviewInterval,
} from "@sbi-dm/core";
import { transaction } from "./db.ts";
import { Store } from "./store.ts";

export interface AppOptions {
  readonly content: LoadedContent;
  readonly db: DatabaseSync;
  readonly mode: ServingMode;
  readonly examDate: string | null;
  /** Where exported files go (app/data). */
  readonly dataDir: string;
  /** Injectable clock for tests. */
  readonly clock?: () => Date;
}

export const FEEDBACK_FILE = "pilot_review_feedback.csv";
export const FEEDBACK_COLUMNS = [
  "flag_id", "item_id", "practice_set_id", "set_position", "microtopic_id", "lesson_ref",
  "item_status", "item_hash", "flag", "note", "mode", "flagged_at",
] as const;

/** Flags the learner can raise: the user-raised quality flags from the rules file, plus OTHER. */
const LEARNER_FLAGS = ["KEY_CHECK", "AMBIGUITY_REPORT"] as const;
const CONFIDENCE = ["sure", "unsure", "guess"] as const;
/** Activities the web app records answers for. Both count toward p_mastery in the rules file. */
const ANSWER_ACTIVITIES = ["topic_practice", "srs_review"] as const;
const OTHER_FLAG_DESCRIPTION = "Anything else about the item (a note is required).";

class ApiError extends Error {
  readonly statusCode: number;
  readonly details: Record<string, unknown>;

  constructor(statusCode: number, message: string, details: Record<string, unknown> = {}) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

function parse<T>(schema: z.ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (!result.success) {
    throw new ApiError(400, "invalid request", {
      issues: result.error.issues.map((i) => `${i.path.join(".") || "(body)"}: ${i.message}`),
    });
  }
  return result.data;
}

/** The learner's local calendar date. */
export function localDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export async function buildApp(options: AppOptions): Promise<FastifyInstance> {
  const { content, mode, examDate, dataDir } = options;
  const { policy } = content;
  const clock = options.clock ?? (() => new Date());
  const store = new Store(options.db);

  for (const flag of LEARNER_FLAGS) {
    if (!(flag in policy.itemQualityFlags)) throw new Error(`rules file no longer defines the ${flag} item quality flag`);
  }
  const flagValues = [...LEARNER_FLAGS, "OTHER"] as const;

  // Indexes over the verified content. Lesson numbers repeat across modules, so lessons are keyed "M06-1.2".
  const moduleById = new Map(content.modules.map((m) => [m.moduleId, m]));
  const lessonsByKey = new Map(content.lessons.map((l) => [l.key, l]));
  const lessonsByModuleRef = new Map(content.lessons.map((l) => [`${l.moduleId} ${l.ref}`, l]));
  const itemsById = new Map(content.items.map((i) => [i.item_id, i]));
  const moduleOfItem = new Map(content.modules.flatMap((m) => m.items.map((i) => [i.item_id, m] as const)));
  const hashes = new Map<string, string>();
  for (const item of content.items) hashes.set(item.item_id, await itemHash(item));
  const microtopicsById = new Map(content.microtopics.map((m) => [m.id, m]));
  const moduleOfMicrotopic = new Map(content.priorityPlan.map((r) => [r.microtopicId, r.moduleId]));
  const setItems = new Map<string, StudyItem[]>();
  const setModule = new Map<string, StudyModule>();
  for (const module of content.modules) {
    for (const set of module.manifest.practice_sets) {
      setItems.set(set.set_id, set.item_ids.map((id) => itemsById.get(id)!));
      setModule.set(set.set_id, module);
    }
  }
  const unitNumber = (unit: string) => Number(unit.replace("Unit ", ""));
  const bulletForUnit = (module: StudyModule, unit: number) =>
    module.manifest.official_bullets.find((b) => unitNumber(b.unit) === unit)?.official_bullet_id ?? null;
  const setForUnit = (module: StudyModule, unit: number) => {
    const bullet = bulletForUnit(module, unit);
    return bullet === null ? null : (module.manifest.practice_sets.find((s) => s.bullet === bullet)?.set_id ?? null);
  };
  /** Every microtopic of every module, in module order: lesson microtopics and optional boxes alike. */
  const moduleMicrotopics = content.modules.flatMap((m) =>
    m.manifest.official_bullets.flatMap((b) => b.microtopics.map((t) => ({ moduleId: m.moduleId, microtopicId: t.microtopic_id }))),
  );

  const lessonLink = (lesson: ModuleLesson) => ({
    id: lesson.key,
    moduleId: lesson.moduleId,
    ref: lesson.ref,
    title: lesson.title,
    href: `/api/lessons/${lesson.key}`,
  });
  const lessonForItem = (item: StudyItem) => {
    const module = moduleOfItem.get(item.item_id)!;
    return lessonsByModuleRef.get(`${module.moduleId} ${LESSON_REF.exec(item.lesson_ref)![2]}`)!;
  };
  /** The lesson that teaches a microtopic, preferring its own module over a bridge preview elsewhere. */
  const lessonForMicrotopic = (microtopicId: string) => {
    const owner = moduleOfMicrotopic.get(microtopicId);
    const teaching = content.lessons.filter((l) => l.microtopicIds.includes(microtopicId));
    return teaching.find((l) => l.moduleId === owner) ?? teaching[0] ?? null;
  };
  const unitsOf = (module: StudyModule) => module.noteSections.units.map((u) => u.unit);
  const lessonSummary = (l: ModuleLesson, studied: ReadonlyMap<string, string>) => ({
    ...lessonLink(l),
    microtopicIds: l.microtopicIds,
    badge: l.badge,
    badges: l.badges,
    tags: l.tags,
    studied: studied.has(l.key),
    locked: false,
  });
  const findModule = (moduleId: string) => {
    const module = moduleById.get(moduleId);
    if (!module) throw new ApiError(404, `no module ${moduleId}`);
    return module;
  };

  const parseOptionCount = (query: unknown) => {
    const optionCount = parse(nextQuery, query).options ?? policy.serving.defaultOptionCount;
    if (!policy.serving.allowedOptionCounts.includes(optionCount)) {
      throw new ApiError(400, `options must be one of ${policy.serving.allowedOptionCounts.join(", ")}`);
    }
    return optionCount;
  };
  /** A question as served: never the key, the explanation or the rationales. */
  const questionPayload = (item: StudyItem, servability: Extract<Servability, { servable: true }>, optionCount: number) => {
    const served = serveItem(servability.item, optionCount, policy);
    return {
      mode,
      setId: item.practice_set_id,
      itemId: item.item_id,
      position: item.set_position,
      total: setItems.get(item.practice_set_id)?.length ?? 0,
      stem: served.stem,
      options: served.options,
      optionCount: served.optionCount,
      label: servability.label,
      lessonLink: lessonLink(lessonForItem(item)),
    };
  };
  const today = () => localDay(clock());
  const nowIso = () => clock().toISOString();

  const nextQuery = z.object({ options: z.coerce.number().int().optional() });
  const app = Fastify({ logger: false });

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ApiError) return reply.code(error.statusCode).send({ error: error.message, ...error.details });
    const status = (error as { statusCode?: number }).statusCode;
    if (status !== undefined && status < 500) return reply.code(status).send({ error: (error as Error).message });
    return reply.code(500).send({ error: "internal error", message: (error as Error).message });
  });

  // 1. Module map: every module with its units, lessons and practice sets. Nothing is locked.
  app.get("/api/modules", async () => {
    const studied = store.studiedLessons();
    const rowsByModule = new Map<string, (typeof content.priorityPlan)[number][]>();
    for (const row of content.priorityPlan) rowsByModule.set(row.moduleId, [...(rowsByModule.get(row.moduleId) ?? []), row]);
    const list = [...rowsByModule.entries()].map(([moduleId, rows]) => {
      const first = rows[0]!;
      const module = moduleById.get(moduleId);
      return {
        moduleId,
        title: first.moduleTitle,
        canonicalSeq: first.moduleSeq,
        recommendedSeq: Number(first.raw.recommended_module_seq),
        microtopicCount: rows.length,
        contentStatus: [...new Set(rows.map((r) => r.contentStatus))],
        pilot: module?.pilot ?? false,
        hasLessons: module !== undefined && module.lessons.length > 0,
        locked: false,
        units: module
          ? unitsOf(module).map((unit) => {
              const setId = setForUnit(module, unit);
              const bullet = bulletForUnit(module, unit);
              const notes = module.noteSections.units.find((u) => u.unit === unit)!;
              return {
                unit,
                title: bullet ? (content.syllabus.bullets.get(bullet)?.text ?? notes.title) : notes.title,
                officialBulletId: bullet,
                lessons: module.lessons.filter((l) => l.unit === unit).map((l) => lessonSummary(l, studied)),
                practiceSet: setId ? { setId, itemCount: setItems.get(setId)!.length } : null,
              };
            })
          : [],
      };
    });
    list.sort((a, b) => a.recommendedSeq - b.recommendedSeq || a.canonicalSeq - b.canonicalSeq);
    return { mode, modules: list };
  });

  // 2. Lesson
  app.get<{ Params: { id: string } }>("/api/lessons/:id", async (request) => {
    const lesson = lessonsByKey.get(request.params.id);
    if (!lesson) throw new ApiError(404, `no lesson ${request.params.id}`);
    const module = moduleById.get(lesson.moduleId)!;
    const studiedAt = store.studiedLessons().get(lesson.key) ?? null;
    const previous = module.lessons[lesson.order - 1];
    const next = module.lessons[lesson.order + 1];
    const setId = setForUnit(module, lesson.unit);
    return {
      ...lessonLink(lesson),
      kind: lesson.kind,
      number: lesson.id,
      unit: lesson.unit,
      microtopicId: lesson.microtopicId,
      microtopicIds: lesson.microtopicIds,
      badge: lesson.badge,
      badges: lesson.badges,
      tags: lesson.tags,
      heading: lesson.heading,
      bodyMarkdown: lesson.bodyMarkdown,
      studied: studiedAt !== null,
      studiedAt,
      locked: false,
      previous: previous ? lessonLink(previous) : null,
      next: next ? lessonLink(next) : null,
      practiceSet: setId ? { setId, itemCount: setItems.get(setId)!.length } : null,
    };
  });

  // 3. Mark studied
  app.post<{ Params: { id: string } }>("/api/lessons/:id/studied", async (request) => {
    const lesson = lessonsByKey.get(request.params.id);
    if (!lesson) throw new ApiError(404, `no lesson ${request.params.id}`);
    const result = store.markStudied(lesson.key, lesson.ref, nowIso());
    return { lessonId: lesson.key, moduleId: lesson.moduleId, ref: lesson.ref, ...result };
  });

  // 4. Next question in a practice set
  app.get<{ Params: { setId: string } }>("/api/practice-sets/:setId/next", async (request) => {
    const items = setItems.get(request.params.setId);
    if (!items) throw new ApiError(404, `no practice set ${request.params.setId}`);
    const optionCount = parseOptionCount(request.query);
    const answered = store.answeredItemIds();
    const suspended = store.suspendedItemIds();
    const counts = { total: items.length, answered: 0, suspended: 0, notServable: 0 };
    for (const item of items) {
      if (answered.has(item.item_id)) { counts.answered++; continue; }
      if (suspended.has(item.item_id)) { counts.suspended++; continue; }
      const servability = isServable(item, mode, policy);
      if (!servability.servable) { counts.notServable++; continue; }
      return { done: false, ...questionPayload(item, servability, optionCount), counts };
    }
    const reason =
      counts.notServable > 0 ? `no servable items in ${mode} mode` : counts.suspended > 0 ? "remaining items are suspended for review" : "all items answered";
    return { done: true, mode, setId: request.params.setId, reason, counts };
  });

  // 5. Submit an answer
  const answerBody = z.strictObject({
    itemId: z.string(),
    chosen: z.int().nonnegative(),
    optionsServed: z.int(),
    seconds: z.number().nonnegative().max(24 * 3600),
    confidence: z.enum(CONFIDENCE),
    recognisedAfterReveal: z.boolean().optional(),
    activity: z.enum(ANSWER_ACTIVITIES).optional(),
  });
  app.post("/api/answers", async (request) => {
    const body = parse(answerBody, request.body);
    const item = itemsById.get(body.itemId);
    if (!item) throw new ApiError(404, `no item ${body.itemId}`);
    const servability = isServable(item, mode, policy);
    if (!servability.servable) throw new ApiError(409, "item is not servable", { reason: servability.reason });
    if (!policy.serving.allowedOptionCounts.includes(body.optionsServed)) {
      throw new ApiError(400, `optionsServed must be one of ${policy.serving.allowedOptionCounts.join(", ")}`);
    }
    let served;
    try {
      served = serveItem(servability.item, body.optionsServed, policy);
    } catch (error) {
      throw new ApiError(400, (error as Error).message);
    }
    if (body.chosen >= served.options.length) throw new ApiError(400, `chosen must be below ${served.options.length}`);

    const activity = body.activity ?? "topic_practice";
    const countsTowardMastery = activityCounts(activity, policy);

    const correct = body.chosen === served.answerIndex;
    // Recognition only matters for a wrong answer (grade 1 instead of 0).
    const recognised = !correct && (body.recognisedAfterReveal ?? false);
    const chosenOriginal = item.options.indexOf(served.options[body.chosen]!);
    const grade = gradeResponse(
      { correct, confidence: body.confidence, responseTimeSec: body.seconds, recognisedAfterReveal: recognised },
      policy,
    );
    const day = today();
    const at = nowIso();

    const mastery = updateMastery(
      store.getMastery(item.microtopic_id, policy),
      {
        activity,
        correct,
        difficulty: item.difficulty,
        servedOptionCount: served.optionCount,
        responseTimeSec: body.seconds,
        date: day,
      },
      policy,
    );
    const cardBefore = store.getCard(item.item_id) ?? null;
    const scheduled = scheduleReview(
      cardBefore ?? newCard(item.item_id, policy),
      grade,
      examDate === null ? { reviewDate: day } : { reviewDate: day, examDate },
      policy,
    );
    const finalMastery = withReviewInterval(mastery, scheduled.card.intervalDays);

    const attemptId = transaction(options.db, () => {
      const id = store.insertAttempt({
        item_id: item.item_id,
        microtopic_id: item.microtopic_id,
        practice_set_id: item.practice_set_id,
        activity,
        counts_toward_mastery: countsTowardMastery ? 1 : 0,
        mode,
        item_status: item.status,
        item_hash: hashes.get(item.item_id)!,
        difficulty: item.difficulty,
        chosen: body.chosen,
        chosen_original: chosenOriginal,
        correct: correct ? 1 : 0,
        seconds: body.seconds,
        confidence: body.confidence,
        options_served: served.optionCount,
        grade,
        study_date: day,
        at,
        card_before: cardBefore === null ? null : JSON.stringify(cardBefore),
        recognised_after_reveal: recognised ? 1 : 0,
      });
      store.saveMastery(finalMastery, at);
      store.saveCard(scheduled.card, item.microtopic_id, at);
      return id;
    });

    return {
      attemptId,
      itemId: item.item_id,
      activity,
      correct,
      recognisedAfterReveal: recognised,
      chosen: body.chosen,
      answerIndex: served.answerIndex,
      correctOption: served.options[served.answerIndex],
      explanation: item.explanation,
      chosenRationale: correct ? null : (item.distractor_rationales?.[String(chosenOriginal)] ?? null),
      lessonLink: lessonLink(lessonForItem(item)),
      label: servability.label,
      grade,
      needsErrorTag: scheduled.lapse,
      nextReviewDue: scheduled.card.dueDate,
      mastery: {
        microtopicId: item.microtopic_id,
        state: masteryState(finalMastery, day, policy),
        pMastery: finalMastery.pMastery,
      },
    };
  });

  // 6. Tag a mistake
  const mistakeBody = z.strictObject({ errorTag: z.string() });
  app.post<{ Params: { id: string } }>("/api/attempts/:id/mistakes", async (request) => {
    const attemptId = Number(request.params.id);
    const body = parse(mistakeBody, request.body);
    if (!policy.errors.taxonomy.includes(body.errorTag)) {
      throw new ApiError(400, `errorTag must be one of ${policy.errors.taxonomy.join(", ")}`);
    }
    const attempt = Number.isInteger(attemptId) ? store.getAttempt(attemptId) : undefined;
    if (!attempt) throw new ApiError(404, `no attempt ${request.params.id}`);
    if (attempt.correct === 1) throw new ApiError(409, "only a wrong answer can be tagged as a mistake");
    const { alreadyTagged } = store.addMistake(attemptId, body.errorTag, nowIso());
    return {
      attemptId,
      errorTag: body.errorTag,
      action: policy.errors.actions[body.errorTag],
      alreadyTagged,
      tags: store.mistakes(attemptId),
    };
  });

  // 7. Progress over every module
  app.get("/api/progress", async () => {
    const day = today();
    const studied = store.studiedLessons();
    const attempts = store.attempts();
    const microtopics = moduleMicrotopics.map(({ moduleId, microtopicId }) => {
      const mastery = store.getMastery(microtopicId, policy);
      return {
        moduleId,
        microtopicId,
        title: microtopicsById.get(microtopicId)?.title ?? microtopicId,
        state: masteryState(mastery, day, policy),
        pMastery: effectivePMastery(mastery, day, policy),
        attempts: mastery.attempts.length,
      };
    });
    const byState: Record<string, number> = { NOT_STARTED: 0, LEARNING: 0, DEVELOPING: 0, MASTERED: 0, AUTOMATIC: 0 };
    for (const m of microtopics) byState[m.state] = (byState[m.state] ?? 0) + 1;
    return {
      mode,
      today: day,
      lessons: {
        studied: content.lessons.filter((l) => studied.has(l.key)).length,
        total: content.lessons.length,
        perModule: content.modules.map((m) => ({
          moduleId: m.moduleId,
          title: m.title,
          studied: m.lessons.filter((l) => studied.has(l.key)).length,
          total: m.lessons.length,
        })),
      },
      practiceSets: [...setItems.entries()].map(([setId, items]) => {
        const ids = new Set(items.map((i) => i.item_id));
        const inSet = attempts.filter((a) => ids.has(a.item_id));
        return {
          setId,
          moduleId: setModule.get(setId)!.moduleId,
          totalItems: items.length,
          answeredItems: new Set(inSet.map((a) => a.item_id)).size,
          attempts: inSet.length,
          correctAttempts: inSet.filter((a) => a.correct === 1).length,
        };
      }),
      microtopics,
      byState,
    };
  });

  // 8. Revision list
  app.get("/api/revision", async () => {
    const day = today();
    const suspended = store.suspendedItemIds();
    const due = store.dueCards(day);
    const entries = store.masteredMicrotopicIds().map((microtopicId) => {
      const mastery = store.getMastery(microtopicId, policy);
      const priority = dynamicPriority(
        {
          mastery,
          staticPriorityScore: microtopicsById.get(microtopicId)?.staticPriorityScore ?? 0,
          today: day,
          dueDate: store.latestDueDate(microtopicId),
          recentSectionAccuracy: null,
        },
        policy,
      );
      return { microtopicId, priority, mastery };
    });
    const ranked = rankRevision(entries.map((e) => ({ microtopicId: e.microtopicId, priority: e.priority })));
    const byId = new Map(entries.map((e) => [e.microtopicId, e]));
    return {
      mode,
      today: day,
      items: ranked.map(({ microtopicId, priority }) => {
        const { mastery } = byId.get(microtopicId)!;
        const lesson = lessonForMicrotopic(microtopicId);
        return {
          microtopicId,
          title: microtopicsById.get(microtopicId)?.title ?? microtopicId,
          priority,
          state: masteryState(mastery, day, policy),
          pMastery: effectivePMastery(mastery, day, policy),
          dueItems: due
            .filter((d) => d.microtopicId === microtopicId && !d.card.leech && !suspended.has(d.card.itemId))
            .filter((d) => {
              const item = itemsById.get(d.card.itemId);
              return item !== undefined && isServable(item, mode, policy).servable;
            })
            .map((d) => ({ itemId: d.card.itemId, dueDate: d.card.dueDate, practiceSetId: itemsById.get(d.card.itemId)!.practice_set_id })),
          lessonLink: lesson ? lessonLink(lesson) : null,
        };
      }),
    };
  });

  // 9. Flag an item
  const flagBody = z
    .strictObject({
      flag: z.enum(flagValues),
      note: z.string().trim().max(2000).optional(),
      attemptId: z.int().positive().optional(),
    })
    .refine((b) => b.flag !== "OTHER" || (b.note !== undefined && b.note !== ""), { message: "OTHER needs a note", path: ["note"] });
  app.post<{ Params: { itemId: string } }>("/api/items/:itemId/flags", async (request) => {
    const item = itemsById.get(request.params.itemId);
    if (!item) throw new ApiError(404, `no item ${request.params.itemId}`);
    const body = parse(flagBody, request.body);
    if (body.attemptId !== undefined) {
      const attempt = store.getAttempt(body.attemptId);
      if (!attempt || attempt.item_id !== item.item_id) throw new ApiError(400, `attempt ${body.attemptId} is not an attempt at ${item.item_id}`);
    }
    const flagId = store.addFlag({
      item_id: item.item_id,
      item_status: item.status,
      item_hash: hashes.get(item.item_id)!,
      flag: body.flag,
      note: body.note === undefined || body.note === "" ? null : body.note,
      mode,
      attempt_id: body.attemptId ?? null,
      at: nowIso(),
    });
    return { flagId, itemId: item.item_id, flag: body.flag, suspended: body.flag === "AMBIGUITY_REPORT" };
  });

  // 10. Export flags
  app.post("/api/flags/export", async () => {
    const rows = store.flags().map((f) => {
      const item = itemsById.get(f.item_id);
      return {
        flag_id: f.id,
        item_id: f.item_id,
        practice_set_id: item?.practice_set_id ?? "",
        set_position: item?.set_position ?? "",
        microtopic_id: item?.microtopic_id ?? "",
        lesson_ref: item?.lesson_ref ?? "",
        item_status: f.item_status,
        item_hash: f.item_hash,
        flag: f.flag,
        note: f.note,
        mode: f.mode,
        flagged_at: f.at,
      };
    });
    mkdirSync(dataDir, { recursive: true });
    const path = join(dataDir, FEEDBACK_FILE);
    // A byte-order mark so Excel reads the file as UTF-8.
    writeFileSync(path, `﻿${toCsv(FEEDBACK_COLUMNS, rows)}`, "utf8");
    return { path, rows: rows.length };
  });

  // 11. Static facts the screens need, all read from the verified content.
  app.get("/api/meta", async () => ({
    mode,
    today: today(),
    examDate,
    pilotModuleId: content.pilotModuleId,
    serving: {
      allowedOptionCounts: policy.serving.allowedOptionCounts,
      defaultOptionCount: policy.serving.defaultOptionCount,
      approvedStatus: policy.serving.approvedStatus,
    },
    timing: { fastSeconds: policy.srs.fastSeconds, confidentSeconds: policy.srs.confidentSeconds },
    confidence: CONFIDENCE,
    errorTags: policy.errors.taxonomy.map((tag) => ({ tag, action: policy.errors.actions[tag] ?? null })),
    flags: flagValues.map((flag) => ({ flag, description: flag === "OTHER" ? OTHER_FLAG_DESCRIPTION : policy.itemQualityFlags[flag]!, noteRequired: flag === "OTHER" })),
  }));

  // 12. Module-level notes: how to use, module map, final revision sheet, sources.
  app.get<{ Params: { moduleId: string } }>("/api/modules/:moduleId/notes", async (request) => {
    const module = findModule(request.params.moduleId);
    const n = module.noteSections;
    return {
      moduleId: module.moduleId,
      title: n.title,
      preamble: n.preamble,
      before: n.before,
      after: n.after,
      units: n.units.map((u) => ({ unit: u.unit, title: u.title })),
    };
  });

  // 13. A unit of a module: preamble, opening sections, lessons, closing sections and its practice set.
  app.get<{ Params: { moduleId: string; unit: string } }>("/api/modules/:moduleId/units/:unit", async (request) => {
    const module = findModule(request.params.moduleId);
    const unit = /^\d+$/.test(request.params.unit) ? Number(request.params.unit) : Number.NaN;
    const notes = module.noteSections.units.find((u) => u.unit === unit);
    if (!notes) throw new ApiError(404, `no unit ${request.params.unit} in ${module.moduleId}`);
    const studied = store.studiedLessons();
    const lessons = module.lessons.filter((l) => l.unit === unit);
    const setId = setForUnit(module, unit);
    const units = unitsOf(module);
    const index = units.indexOf(unit);
    return {
      moduleId: module.moduleId,
      moduleTitle: module.title,
      unit,
      title: notes.title,
      officialBulletId: bulletForUnit(module, unit),
      preamble: notes.preamble,
      intro: notes.intro,
      closing: notes.closing,
      lessons: lessons.map((l) => lessonSummary(l, studied)),
      studiedLessons: lessons.filter((l) => studied.has(l.key)).length,
      practiceSet: setId ? { setId, itemCount: setItems.get(setId)!.length, locked: false } : null,
      previousUnit: units[index - 1] ?? null,
      nextUnit: units[index + 1] ?? null,
    };
  });

  // 14. One item as a question, for spaced-repetition reviews. Same serving rules, no key.
  app.get<{ Params: { itemId: string } }>("/api/items/:itemId/question", async (request) => {
    const item = itemsById.get(request.params.itemId);
    if (!item) throw new ApiError(404, `no item ${request.params.itemId}`);
    const optionCount = parseOptionCount(request.query);
    const servability = isServable(item, mode, policy);
    if (!servability.servable) throw new ApiError(409, "item is not servable", { reason: servability.reason });
    if (store.suspendedItemIds().has(item.item_id)) throw new ApiError(409, "item is suspended for review", { reason: "AMBIGUITY_REPORT flag" });
    const card = store.getCard(item.item_id);
    return { ...questionPayload(item, servability, optionCount), dueDate: card?.dueDate ?? null };
  });

  // 15. "I recognised it after seeing the answer": regrade a wrong answer 0 <-> 1 and reschedule it.
  const recognisedBody = z.strictObject({ recognised: z.boolean() });
  app.patch<{ Params: { id: string } }>("/api/attempts/:id/recognised", async (request) => {
    const attemptId = /^\d+$/.test(request.params.id) ? Number(request.params.id) : Number.NaN;
    const body = parse(recognisedBody, request.body);
    const attempt = Number.isInteger(attemptId) ? store.getAttempt(attemptId) : undefined;
    if (!attempt) throw new ApiError(404, `no attempt ${request.params.id}`);
    if (attempt.correct === 1) throw new ApiError(409, "only a wrong answer can be marked as recognised");
    if (store.latestAttemptId(attempt.item_id) !== attempt.id) {
      throw new ApiError(409, "only the item's latest attempt can be changed: a later answer has already rescheduled it");
    }
    const grade = gradeResponse(
      { correct: false, confidence: attempt.confidence as (typeof CONFIDENCE)[number], responseTimeSec: attempt.seconds, recognisedAfterReveal: body.recognised },
      policy,
    );
    const before: ReviewCard = attempt.card_before === null ? newCard(attempt.item_id, policy) : (JSON.parse(attempt.card_before) as ReviewCard);
    const scheduled = scheduleReview(
      before,
      grade,
      examDate === null ? { reviewDate: attempt.study_date } : { reviewDate: attempt.study_date, examDate },
      policy,
    );
    // p_mastery is untouched: the answer was still wrong. Only the grade and the schedule change.
    transaction(options.db, () => {
      store.regradeAttempt(attempt.id, grade, body.recognised);
      store.saveCard(scheduled.card, attempt.microtopic_id, nowIso());
    });
    return { attemptId: attempt.id, recognised: body.recognised, grade, nextReviewDue: scheduled.card.dueDate, needsErrorTag: scheduled.lapse };
  });

  // 16. Mistake log: wrong answers, newest first, optionally only those with one error tag.
  const mistakesQuery = z.object({ tag: z.string().optional() });
  app.get("/api/mistakes", async (request) => {
    const { tag } = parse(mistakesQuery, request.query);
    if (tag !== undefined && !policy.errors.taxonomy.includes(tag)) {
      throw new ApiError(400, `tag must be one of ${policy.errors.taxonomy.join(", ")}`);
    }
    const rows = store.wrongAttempts(tag);
    const counts: Record<string, number> = Object.fromEntries(policy.errors.taxonomy.map((t) => [t, 0]));
    for (const row of store.wrongAttempts()) for (const t of row.tags) counts[t] = (counts[t] ?? 0) + 1;
    return {
      mode,
      tag: tag ?? null,
      counts,
      items: rows.map((r) => {
        const item = itemsById.get(r.item_id);
        return {
          attemptId: r.id,
          itemId: r.item_id,
          microtopicId: r.microtopic_id,
          microtopicTitle: microtopicsById.get(r.microtopic_id)?.title ?? r.microtopic_id,
          practiceSetId: r.practice_set_id,
          activity: r.activity,
          at: r.at,
          studyDate: r.study_date,
          seconds: r.seconds,
          confidence: r.confidence,
          grade: r.grade,
          recognisedAfterReveal: r.recognised_after_reveal === 1,
          itemStatus: r.item_status,
          stem: item?.stem ?? null,
          chosenOption: item?.options[r.chosen_original] ?? null,
          correctOption: item ? item.options[item.answer_index] : null,
          chosenRationale: item?.distractor_rationales?.[String(r.chosen_original)] ?? null,
          explanation: item?.explanation ?? null,
          tags: r.tags.map((t) => ({ tag: t, action: policy.errors.actions[t] ?? null })),
          lessonLink: item ? lessonLink(lessonForItem(item)) : null,
        };
      }),
    };
  });

  return app;
}
