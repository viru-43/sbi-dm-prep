import { describe, expect, it } from "vitest";
import { ContentLoadError, parseCsv, parseCsvTable } from "../src/index.ts";

describe("parseCsv", () => {
  it("parses plain rows with LF and CRLF endings", () => {
    expect(parseCsv("a,b\n1,2\n")).toEqual([["a", "b"], ["1", "2"]]);
    expect(parseCsv("a,b\r\n1,2\r\n")).toEqual([["a", "b"], ["1", "2"]]);
    expect(parseCsv("a,b\n1,2")).toEqual([["a", "b"], ["1", "2"]]);
  });

  it("handles quoted commas, doubled quotes, embedded newlines and empty fields", () => {
    const text = 'id,text\r\n1,"Hello, world"\r\n2,"She said ""hi"""\r\n3,"line one\r\nline two"\r\n4,\r\n5,""';
    expect(parseCsv(text)).toEqual([
      ["id", "text"],
      ["1", "Hello, world"],
      ["2", 'She said "hi"'],
      ["3", "line one\r\nline two"],
      ["4", ""],
      ["5", ""],
    ]);
  });

  it("returns no rows for empty text", () => {
    expect(parseCsv("")).toEqual([]);
  });

  it.each([
    ['a,"open\n', "never closed"],
    ['a,b"c\n', "quote inside an unquoted field"],
    ['"a"b,c\n', "after closing quote"],
    ["a,b\rc\n", "carriage return without line feed"],
  ])("rejects malformed CSV %j", (text, message) => {
    expect(() => parseCsv(text, "x.csv")).toThrow(message);
  });
});

describe("parseCsvTable", () => {
  it("keys records by header name", () => {
    const table = parseCsvTable("id,name\n1,a\n2,b\n", "x.csv", ["id"]);
    expect(table.records).toEqual([{ id: "1", name: "a" }, { id: "2", name: "b" }]);
  });

  it("rejects an uneven row, a missing column and a duplicate column", () => {
    expect(() => parseCsvTable("id,name\n1\n", "x.csv", [])).toThrow("data row 1 has 1 cells, header has 2");
    expect(() => parseCsvTable("id\n1\n", "x.csv", ["name"])).toThrow("missing column(s): name");
    expect(() => parseCsvTable("id,id\n1,2\n", "x.csv", [])).toThrow('duplicate column "id"');
  });

  it("reports errors as PARSE_ERROR naming the file", () => {
    try {
      parseCsvTable("", "x.csv", []);
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(ContentLoadError);
      expect((error as ContentLoadError).issues).toEqual([{ code: "PARSE_ERROR", path: "x.csv", message: "has no header row" }]);
    }
  });
});
