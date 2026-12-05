import { useEffect, useRef, useState } from "react";

/** Measures active time: it can be paused (tab hidden) and resumed. */
export class Stopwatch {
  private accumulated = 0;
  private startedAt: number | null = null;
  private readonly now: () => number;

  constructor(now: () => number = () => Date.now()) {
    this.now = now;
  }

  get running(): boolean {
    return this.startedAt !== null;
  }

  start(): void {
    if (this.startedAt === null) this.startedAt = this.now();
  }

  pause(): void {
    if (this.startedAt === null) return;
    this.accumulated += this.now() - this.startedAt;
    this.startedAt = null;
  }

  reset(): void {
    this.accumulated = 0;
    this.startedAt = null;
  }

  elapsedMs(): number {
    return this.accumulated + (this.startedAt === null ? 0 : this.now() - this.startedAt);
  }
}

/**
 * Seconds spent on the current question. Runs while `active`, pauses while the tab is hidden,
 * and starts again from zero whenever `resetKey` changes.
 */
export function useQuestionTimer(active: boolean, resetKey: unknown): { seconds: number; paused: boolean; elapsedMs: () => number } {
  const watch = useRef(new Stopwatch());
  const [, setTick] = useState(0);
  const [hidden, setHidden] = useState(() => typeof document !== "undefined" && document.visibilityState === "hidden");

  useEffect(() => {
    watch.current.reset();
    setTick((t) => t + 1);
  }, [resetKey]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (active && !hidden) watch.current.start();
    else watch.current.pause();
    if (!active || hidden) return;
    const timer = setInterval(() => setTick((t) => t + 1), 500);
    return () => clearInterval(timer);
  }, [active, hidden, resetKey]);

  return { seconds: Math.floor(watch.current.elapsedMs() / 1000), paused: active && hidden, elapsedMs: () => watch.current.elapsedMs() };
}

export function formatSeconds(total: number): string {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
