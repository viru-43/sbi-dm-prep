import { describe, expect, it } from "vitest";
import { itemHash, parseCsv, toCsv } from "../src/index.ts";
import { validItem } from "./helpers.ts";

describe("toCsv", () => {
  it("writes a header and rows with CRLF endings, quoting only when needed", () => {
    const csv = toCsv(["id", "note"], [
      { id: 1, note: "plain" },
      { id: 2, note: 'has "quotes", commas\nand a newline' },
      { id: 3, note: null },
    ]);
    expect(csv).toBe('id,note\r\n1,plain\r\n2,"has ""quotes"", commas\nand a newline"\r\n3,\r\n');
  });

  it("round-trips through the strict parser", () => {
    const rows = [{ a: "x,y", b: '"z"' }, { a: "", b: "line1\r\nline2" }, { a: "ü · é", b: "0" }];
    expect(parseCsv(toCsv(["a", "b"], rows))).toEqual([["a", "b"], ["x,y", '"z"'], ["", "line1\r\nline2"], ["ü · é", "0"]]);
  });
});

describe("itemHash", () => {
  it("is stable across key order and changes with content", async () => {
    const item = validItem();
    const reordered = Object.fromEntries(Object.entries(item).reverse());
    expect(await itemHash(reordered)).toBe(await itemHash(item));
    expect(await itemHash(item)).toMatch(/^[0-9a-f]{64}$/);
    expect(await itemHash({ ...item, stem: `${item.stem}?` })).not.toBe(await itemHash(item));
  });
});
