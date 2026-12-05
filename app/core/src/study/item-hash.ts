import { sha256Hex } from "../content/hash.ts";
import { stableStringify } from "../content/schema-describe.ts";

/**
 * SHA-256 of an item's JSON with object keys sorted, so the same item content always gives the
 * same hash. Attempts and flags record it to show exactly which version of an item they were about.
 */
export async function itemHash(item: unknown): Promise<string> {
  return sha256Hex(new TextEncoder().encode(stableStringify(item)));
}
