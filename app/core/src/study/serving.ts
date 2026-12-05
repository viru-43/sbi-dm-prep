import { type Item, itemSchema } from "../content/item-schema.ts";
import type { StudyPolicy } from "./policy.ts";

export const SERVING_MODES = ["production", "pilot_review"] as const;
export type ServingMode = (typeof SERVING_MODES)[number];

/**
 * Statuses pilot_review mode serves on top of the approved status (CLAUDE.md rule). REVISE,
 * RETIRED and a missing status are never served in any mode.
 */
export const PILOT_REVIEW_EXTRA_STATUSES = ["DRAFT_FOR_REVIEW"] as const;
export type DraftLabel = (typeof PILOT_REVIEW_EXTRA_STATUSES)[number];

/** Reads APP_MODE: unset means production; anything other than the two modes is an error. */
export function parseServingMode(value: string | undefined): ServingMode {
  if (value === undefined || value === "") return "production";
  if ((SERVING_MODES as readonly string[]).includes(value)) return value as ServingMode;
  throw new Error(`APP_MODE must be "production" or "pilot_review", not "${value}"`);
}

export type Servability =
  | { readonly servable: true; readonly item: Item; /** Must be shown on screen when not null. */ readonly label: DraftLabel | null }
  | { readonly servable: false; readonly reason: string };

/**
 * An item is servable only if it passes item_schema (status included) and its status is the
 * approved status from mock_blueprints.json assessment_serving_schema. In pilot_review mode a
 * DRAFT_FOR_REVIEW item is also servable, and carries a label the screen must show.
 */
export function isServable(item: unknown, mode: ServingMode, policy: StudyPolicy): Servability {
  if (!(SERVING_MODES as readonly string[]).includes(mode)) throw new Error(`unknown serving mode: ${String(mode)}`);
  const parsed = itemSchema.safeParse(item);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return { servable: false, reason: `fails item_schema: ${first ? `${first.path.join(".")}: ${first.message}` : "invalid"}` };
  }
  const { status } = parsed.data;
  if (status === policy.serving.approvedStatus) return { servable: true, item: parsed.data, label: null };
  if (mode === "pilot_review" && (PILOT_REVIEW_EXTRA_STATUSES as readonly string[]).includes(status)) {
    return { servable: true, item: parsed.data, label: status as DraftLabel };
  }
  return { servable: false, reason: `status ${status} is not served in ${mode} mode` };
}

export interface ServedQuestion {
  readonly itemId: string;
  readonly stem: string;
  readonly options: readonly string[];
  readonly answerIndex: number;
  /** The served option count; it sets p_guess for the BKT update. */
  readonly optionCount: number;
}

/**
 * Presents an item with the requested option count. 4 options use the item's precomputed
 * four_option_variant (options and answer index); 5 options use the item as authored.
 */
export function serveItem(item: Item, optionCount: number, policy: StudyPolicy): ServedQuestion {
  if (!policy.serving.allowedOptionCounts.includes(optionCount)) {
    throw new Error(`option count ${optionCount} is not allowed (allowed: ${policy.serving.allowedOptionCounts.join(", ")})`);
  }
  if (optionCount === item.options.length) {
    return { itemId: item.item_id, stem: item.stem, options: item.options, answerIndex: item.answer_index, optionCount };
  }
  if (optionCount === 4 && item.options.length === 5) {
    const variant = item.four_option_variant;
    if (!variant) throw new Error(`${item.item_id} has 5 options but no four_option_variant`);
    return { itemId: item.item_id, stem: item.stem, options: variant.options, answerIndex: variant.answer_index, optionCount };
  }
  throw new Error(`${item.item_id} has ${item.options.length} options and cannot be served with ${optionCount}`);
}
