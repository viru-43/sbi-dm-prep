import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CONTENT_PATHS, parseStudyPolicy, type MicrotopicMastery, type StudyPolicy } from "../src/index.ts";
import { defaultRepoRoot } from "../node/index.ts";

/** Raw JSON of the two policy documents, read (never written) from the repo. */
export function realPolicyDocuments(): { rules: any; blueprints: any } {
  const read = (path: string) => JSON.parse(readFileSync(join(defaultRepoRoot, path), "utf8"));
  return { rules: read(CONTENT_PATHS.revisionRules), blueprints: read(CONTENT_PATHS.mockBlueprints) };
}

export function realPolicy(): StudyPolicy {
  const { rules, blueprints } = realPolicyDocuments();
  return parseStudyPolicy(rules, blueprints);
}

export const TODAY = "2026-12-05";

/** A mastery state with `count` attempts at the given difficulty and time, evidence dated TODAY. */
export function masteryWith(
  pMastery: number,
  attempts: { count: number; difficulty?: "D1" | "D2" | "D3" | "D4" | "D5"; responseTimeSec?: number }[] = [],
  currentIntervalDays: number | null = 7,
): MicrotopicMastery {
  return {
    microtopicId: "S2.A.1.04",
    pMastery,
    attempts: attempts.flatMap(({ count, difficulty = "D2", responseTimeSec = 50 }) =>
      Array.from({ length: count }, () => ({ difficulty, correct: true, responseTimeSec, date: TODAY })),
    ),
    lastEvidenceDate: attempts.length > 0 ? TODAY : null,
    currentIntervalDays,
  };
}
