import { fail } from "./errors.ts";

/**
 * Strict RFC 4180 parser: comma separator, double-quoted fields, "" for a literal quote,
 * LF or CRLF row ends, newlines allowed inside quotes. A final row end is optional.
 * Throws on an unbalanced quote, a quote inside an unquoted field, text after a closing
 * quote, or a bare CR.
 */
export function parseCsv(text: string, path = "<csv>"): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  let afterQuote = false; // just closed a quoted field
  let line = 1;
  let quoteStartLine = 1;

  const endField = () => {
    row.push(field);
    field = "";
    afterQuote = false;
  };
  const endRow = () => {
    endField();
    rows.push(row);
    row = [];
  };

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
          afterQuote = true;
        }
      } else {
        if (c === "\n") line++;
        field += c;
      }
      continue;
    }
    if (c === ",") {
      endField();
    } else if (c === "\n" || c === "\r") {
      if (c === "\r") {
        if (text[i + 1] !== "\n") fail("PARSE_ERROR", path, `line ${line}: carriage return without line feed`);
        i++;
      }
      endRow();
      line++;
    } else if (afterQuote) {
      fail("PARSE_ERROR", path, `line ${line}: unexpected character after closing quote`);
    } else if (c === '"') {
      if (field !== "") fail("PARSE_ERROR", path, `line ${line}: quote inside an unquoted field`);
      inQuotes = true;
      quoteStartLine = line;
    } else {
      field += c;
    }
  }

  if (inQuotes) fail("PARSE_ERROR", path, `line ${quoteStartLine}: quoted field is never closed`);
  if (field !== "" || afterQuote || row.length > 0) endRow();
  return rows;
}

export interface CsvTable {
  readonly header: readonly string[];
  readonly records: readonly Readonly<Record<string, string>>[];
}

/**
 * Parses CSV with a header row into records keyed by column name. Every row must have as
 * many cells as the header, header names must be unique, and the required columns present.
 */
export function parseCsvTable(text: string, path: string, requiredColumns: readonly string[]): CsvTable {
  const rows = parseCsv(text, path);
  const [header, ...body] = rows;
  if (!header) return fail("PARSE_ERROR", path, "has no header row");

  const seen = new Set<string>();
  for (const name of header) {
    if (seen.has(name)) fail("PARSE_ERROR", path, `duplicate column "${name}"`);
    seen.add(name);
  }
  const missing = requiredColumns.filter((c) => !seen.has(c));
  if (missing.length > 0) fail("PARSE_ERROR", path, `missing column(s): ${missing.join(", ")}`);

  const records = body.map((cells, index) => {
    if (cells.length !== header.length) {
      fail("PARSE_ERROR", path, `data row ${index + 1} has ${cells.length} cells, header has ${header.length}`);
    }
    return Object.fromEntries(header.map((name, i) => [name, cells[i] ?? ""]));
  });
  return { header, records };
}

/** Quotes a CSV field when it contains a comma, quote, CR or LF (RFC 4180). */
function csvField(value: string | number | boolean | null | undefined): string {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** Writes RFC 4180 CSV with CRLF row ends: a header row, then one row per record. */
export function toCsv(
  header: readonly string[],
  rows: readonly Readonly<Record<string, string | number | boolean | null | undefined>>[],
): string {
  const lines = [header.map(csvField).join(","), ...rows.map((row) => header.map((h) => csvField(row[h])).join(","))];
  return `${lines.join("\r\n")}\r\n`;
}
