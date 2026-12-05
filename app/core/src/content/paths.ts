/** Paths are relative to the repo root, with forward slashes, exactly as content-manifest.json lists them. */
export const CONTENT_MANIFEST_PATH = "content-manifest.json";

/** The read-only input folders. Every file under them must be listed in the manifest. */
export const CONTENT_ROOTS = ["academic", "study-course"] as const;

export const CONTENT_PATHS = {
  syllabus: "academic/source/official_syllabus.json",
  microtopics: "academic/source/microtopics.csv",
  mockBlueprints: "academic/source/mock_blueprints.json",
  /** Frozen base rules: hash-checked only, never used for mastery, SRS or priority. */
  frozenRevisionRules: "academic/source/revision_rules.json",
  priorityPlan: "study-course/learning_priority_plan.csv",
  pilotManifest: "study-course/pilot_content_manifest.json",
  /** The rules the app uses for mastery, SRS and priority. */
  revisionRules: "study-course/policy/revision_rules_effective.json",
  learningNotes: "study-course/pilot_learning_notes.md",
  pilotItems: "study-course/authoring/pilot_items_full.json",
} as const;

export const EXPECTED_MICROTOPIC_ROWS = 391;
export const EXPECTED_PILOT_ITEMS = 51;
