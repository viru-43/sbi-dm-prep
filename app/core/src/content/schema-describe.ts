/**
 * Flattens a JSON Schema into one entry per location, dropping only `description` text, so two
 * schemas can be compared constraint by constraint. Keys: "$" for the root, "a.b" for nested
 * properties, "a[]" for array items, "a{pattern}" for patternProperties.
 */
export type SchemaDescription = Record<string, Record<string, unknown>>;

const IGNORED = new Set(["description", "$comment"]);

export function describeJsonSchema(schema: unknown): SchemaDescription {
  const out: SchemaDescription = {};
  walk(schema, "", out);
  return out;
}

function walk(node: unknown, key: string, out: SchemaDescription): void {
  if (node === null || typeof node !== "object" || Array.isArray(node)) {
    out[key || "$"] = { $value: node };
    return;
  }
  const entry: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
    if (IGNORED.has(k)) continue;
    if (k === "properties" && v && typeof v === "object") {
      const props = v as Record<string, unknown>;
      entry.properties = Object.keys(props).sort();
      for (const [name, sub] of Object.entries(props)) walk(sub, key ? `${key}.${name}` : name, out);
    } else if (k === "items") {
      walk(v, `${key || "$"}[]`, out);
    } else if (k === "patternProperties" && v && typeof v === "object") {
      const props = v as Record<string, unknown>;
      entry.patternProperties = Object.keys(props).sort();
      for (const [pattern, sub] of Object.entries(props)) walk(sub, `${key || "$"}{${pattern}}`, out);
    } else {
      entry[k] = v;
    }
  }
  out[key || "$"] = entry;
}

/** JSON with object keys sorted, for order-independent comparison. */
export function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v)}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? "undefined";
}

/** Lists the locations where two descriptions differ. Empty when they match. */
export function diffDescriptions(expected: SchemaDescription, actual: SchemaDescription): string[] {
  const keys = [...new Set([...Object.keys(expected), ...Object.keys(actual)])].sort();
  const diffs: string[] = [];
  for (const key of keys) {
    const e = expected[key];
    const a = actual[key];
    if (e === undefined) diffs.push(`${key}: new in the content schema ${stableStringify(a)}`);
    else if (a === undefined) diffs.push(`${key}: missing from the content schema`);
    else if (stableStringify(e) !== stableStringify(a)) diffs.push(`${key}: expected ${stableStringify(e)}, found ${stableStringify(a)}`);
  }
  return diffs;
}
