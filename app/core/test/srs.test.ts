import { describe, expect, it } from "vitest";
import { compressInterval, type Grade, gradeResponse, newCard, type ReviewCard, scheduleReview } from "../src/index.ts";
import { realPolicy, TODAY } from "./study-helpers.ts";

const policy = realPolicy();

describe("gradeResponse", () => {
  const grade = (correct: boolean, confidence: "sure" | "unsure" | "guess", responseTimeSec: number, recognisedAfterReveal?: boolean) =>
    gradeResponse(recognisedAfterReveal === undefined ? { correct, confidence, responseTimeSec } : { correct, confidence, responseTimeSec, recognisedAfterReveal }, policy);

  it("grades wrong answers 0, or 1 when the answer was recognised after seeing it", () => {
    expect(grade(false, "sure", 20)).toBe(0);
    expect(grade(false, "sure", 20, false)).toBe(0);
    expect(grade(false, "guess", 200, true)).toBe(1);
  });

  it("grades 4 for correct, sure and <= 45 s", () => {
    expect(grade(true, "sure", 0)).toBe(4);
    expect(grade(true, "sure", 45)).toBe(4);
  });

  it("grades 3 for correct, sure and <= 75 s", () => {
    expect(grade(true, "sure", 45.1)).toBe(3);
    expect(grade(true, "sure", 75)).toBe(3);
  });

  it("grades 2 for any other correct answer, including confident answers of 76-120 s", () => {
    expect(grade(true, "sure", 75.1)).toBe(2);
    expect(grade(true, "sure", 100)).toBe(2);
    expect(grade(true, "sure", 120)).toBe(2);
    expect(grade(true, "sure", 121)).toBe(2);
    expect(grade(true, "unsure", 10)).toBe(2);
    expect(grade(true, "guess", 10)).toBe(2);
  });

  it("ignores recognisedAfterReveal on a correct answer and rejects a negative time", () => {
    expect(grade(true, "sure", 30, true)).toBe(4);
    expect(() => grade(true, "sure", -1)).toThrow(">= 0");
  });
});

function reviewMany(grades: Grade[], card: ReviewCard = newCard("IT-10001", policy), examDate?: string) {
  const history: ReviewCard[] = [];
  let date = TODAY;
  for (const g of grades) {
    const when = examDate === undefined ? { reviewDate: date } : { reviewDate: date, examDate };
    card = scheduleReview(card, g, when, policy).card;
    history.push(card);
    date = card.dueDate!;
  }
  return history;
}

describe("scheduleReview", () => {
  it("starts a card at ease 2.5 with nothing scheduled", () => {
    expect(newCard("IT-10001", policy)).toEqual({ itemId: "IT-10001", ease: 2.5, intervalDays: 0, repetitions: 0, lapses: 0, dueDate: null, leech: false });
  });

  it("climbs the 1, 3, 7, 14, 30 day ladder, then grows by ease", () => {
    const history = reviewMany([3, 3, 3, 3, 3, 3, 3]);
    expect(history.map((c) => c.intervalDays)).toEqual([1, 3, 7, 14, 30, 75, 188]);
    expect(history[0]!.dueDate).toBe("2026-12-06");
    expect(history[1]!.dueDate).toBe("2026-12-09");
  });

  it("changes ease by the grade's delta and clamps it to [1.3, 2.8]", () => {
    expect(scheduleReview(newCard("x", policy), 4, { reviewDate: TODAY }, policy).card.ease).toBeCloseTo(2.6);
    expect(scheduleReview(newCard("x", policy), 2, { reviewDate: TODAY }, policy).card.ease).toBeCloseTo(2.45);
    expect(reviewMany([4, 4, 4, 4, 4]).at(-1)!.ease).toBe(2.8);
    expect(reviewMany([0, 0, 0, 0, 0, 0, 0, 0]).at(-1)!.ease).toBe(1.3);
  });

  it("uses the new ease when growing past the ladder", () => {
    const history = reviewMany([3, 3, 3, 3, 3, 2]);
    expect(history.at(-1)!.ease).toBeCloseTo(2.45);
    expect(history.at(-1)!.intervalDays).toBe(Math.round(30 * 2.45));
  });

  it.each([0, 1] as const)("treats grade %i as a lapse: interval back to 1 day, success count reset", (grade) => {
    const card = reviewMany([3, 3, 3]).at(-1)!;
    const result = scheduleReview(card, grade, { reviewDate: "2027-01-01" }, policy);
    expect(result.lapse).toBe(true);
    expect(result.card).toMatchObject({ intervalDays: 1, repetitions: 0, lapses: 1, dueDate: "2027-01-02" });
    // The next success restarts the ladder.
    expect(scheduleReview(result.card, 3, { reviewDate: "2027-01-02" }, policy).card.intervalDays).toBe(1);
  });

  it("does not treat grade 2 as a lapse", () => {
    expect(scheduleReview(newCard("x", policy), 2, { reviewDate: TODAY }, policy).lapse).toBe(false);
  });

  it("flags a leech after 4 lapses", () => {
    const history = reviewMany([0, 3, 0, 3, 0, 3, 0]);
    expect(history.map((c) => c.leech)).toEqual([false, false, false, false, false, false, true]);
    expect(history.at(-1)!.lapses).toBe(4);
  });

  it("rejects a grade outside 0-4", () => {
    expect(() => scheduleReview(newCard("x", policy), 5 as Grade, { reviewDate: TODAY }, policy)).toThrow("grade must be 0-4");
  });
});

describe("exam-date compression", () => {
  it("caps the interval at floor(days_to_exam / 3)", () => {
    expect(compressInterval(7, TODAY, "2026-12-20", policy)).toBe(5); // 15 days to exam
    expect(compressInterval(3, TODAY, "2026-12-20", policy)).toBe(3);
  });

  it("never goes below 1 day, including on or after exam day", () => {
    expect(compressInterval(30, TODAY, "2026-12-07", policy)).toBe(1); // floor(2/3) = 0
    expect(compressInterval(30, TODAY, TODAY, policy)).toBe(1);
    expect(compressInterval(30, TODAY, "2026-12-01", policy)).toBe(1);
  });

  it("applies to every scheduled review when an exam date is given", () => {
    const history = reviewMany([3, 3, 3, 3, 3, 3], newCard("x", policy), "2027-01-15");
    // Reviews on 12-05, 12-06, 12-09 need no cap. On 12-16 (30 days out) 14 is capped to 10;
    // on 12-26 (20 days out) 30 is capped to 6; on 01-01 (14 days out) 15 is capped to 4.
    expect(history.map((c) => c.intervalDays)).toEqual([1, 3, 7, 10, 6, 4]);
    for (const card of history) expect(card.dueDate! <= "2027-01-15").toBe(true);
  });
});
