import { describe, expect, it, vi } from "vitest";
import { ApiError, httpApi } from "../src/api.ts";
import { Stopwatch, formatSeconds } from "../src/stopwatch.ts";

describe("Stopwatch", () => {
  it("counts only running time across pauses and resets to zero", () => {
    let now = 1_000;
    const watch = new Stopwatch(() => now);
    watch.start();
    now += 5_000;
    expect(watch.elapsedMs()).toBe(5_000);
    watch.pause();
    now += 60_000;
    expect(watch.elapsedMs()).toBe(5_000);
    watch.start();
    watch.start();
    now += 2_500;
    expect(watch.elapsedMs()).toBe(7_500);
    expect(watch.running).toBe(true);
    watch.reset();
    expect(watch.elapsedMs()).toBe(0);
    expect(watch.running).toBe(false);
  });

  it("formats seconds as m:ss", () => {
    expect(formatSeconds(0)).toBe("0:00");
    expect(formatSeconds(75)).toBe("1:15");
    expect(formatSeconds(600)).toBe("10:00");
  });
});

describe("httpApi", () => {
  const respond = (status: number, body: unknown) =>
    vi.fn(async (_url: string | URL | Request, _init?: RequestInit) => new Response(body === undefined ? "" : JSON.stringify(body), { status }));

  it("sends JSON bodies with the right method and path", async () => {
    const fetchImpl = respond(200, { attemptId: 3, recognised: true, grade: 1, nextReviewDue: "2026-12-06", needsErrorTag: true });
    const api = httpApi("", fetchImpl as unknown as typeof fetch);
    await api.setRecognised(3, true);
    expect(fetchImpl).toHaveBeenCalledWith("/api/attempts/3/recognised", expect.objectContaining({ method: "PATCH", body: '{"recognised":true}' }));
    await api.nextQuestion("PS-M09-U1", 4);
    expect(fetchImpl.mock.calls[1]![0]).toBe("/api/practice-sets/PS-M09-U1/next?options=4");
    await api.mistakes("CONCEPT_GAP");
    expect(fetchImpl.mock.calls[2]![0]).toBe("/api/mistakes?tag=CONCEPT_GAP");
    await api.mistakes();
    expect(fetchImpl.mock.calls[3]![0]).toBe("/api/mistakes");
  });

  it("turns error responses into an ApiError with the server's reason", async () => {
    const api = httpApi("", respond(409, { error: "item is not servable", reason: "status DRAFT_FOR_REVIEW is not served in production mode" }) as unknown as typeof fetch);
    const error = await api.itemQuestion("IT-10001", 5).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(409);
    expect((error as ApiError).message).toBe("item is not servable: status DRAFT_FOR_REVIEW is not served in production mode");

    const invalid = httpApi("", respond(400, { error: "invalid request", issues: ["chosen: too big"] }) as unknown as typeof fetch);
    await expect(invalid.answer({ itemId: "x", chosen: 9, optionsServed: 5, seconds: 1, confidence: "sure", activity: "topic_practice" })).rejects.toThrow(
      "invalid request: chosen: too big",
    );
  });
});
