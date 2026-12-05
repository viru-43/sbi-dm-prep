import { z } from "zod";

export const MICROTOPIC_ID = /^S[1-4]\.[A-D]\.\d+\.\d{2}$/;
export const MICROTOPIC_ID_GLOBAL = /S[1-4]\.[A-D]\.\d+\.\d{2}/g;
export const BULLET_ID = /^S[1-4]\.[A-D]\.\d+$/;
export const SUBSECTION_ID = /^S[1-4]\.[A-D]$/;
export const ITEM_ID = /^IT-\d{5}$/;

export const SECTION_IDS = ["S1", "S2", "S3", "S4"] as const;
export const CLASSIFICATIONS = [
  "OFFICIAL_EXPLICIT",
  "OFFICIAL_IMPLIED",
  "SUPPORTING",
  "ENRICHMENT",
  "MANAGER_ADJACENT",
] as const;
export const PRIORITY_TIERS = ["P1", "P2", "P3", "P4"] as const;
export const COGNITIVE_LEVELS = ["L1", "L2", "L3", "L4", "L5"] as const;

export const microtopicIdSchema = z.string().regex(MICROTOPIC_ID, "must look like S2.A.1.04");
export const bulletIdSchema = z.string().regex(BULLET_ID, "must look like S2.A.1");
export const itemIdSchema = z.string().regex(ITEM_ID, "must look like IT-10001");

/** CSV cell helpers: CSV values arrive as strings. */
export const yesNoCell = z.enum(["Y", "N"]).transform((v) => v === "Y");
export const intCell = z
  .string()
  .regex(/^\d+$/, "must be a whole number")
  .transform((v) => Number(v));
export const numberCell = z
  .string()
  .regex(/^-?\d+(\.\d+)?$/, "must be a number")
  .transform((v) => Number(v));
