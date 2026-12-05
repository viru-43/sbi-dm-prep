import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Api, Meta } from "./api.ts";

export interface AppContextValue {
  readonly api: Api;
  readonly meta: Meta;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppContext");
  return value;
}

export interface Loaded<T> {
  readonly data: T | undefined;
  readonly error: string | null;
  readonly loading: boolean;
  readonly reload: () => void;
  readonly setData: (data: T) => void;
}

/** Loads data when the dependencies change; ignores answers that arrive after a newer request. */
export function useLoad<T>(load: () => Promise<T>, deps: readonly unknown[]): Loaded<T> {
  const [data, setData] = useState<T | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);
  const request = useRef(0);

  useEffect(() => {
    const id = ++request.current;
    setLoading(true);
    setError(null);
    load().then(
      (value) => {
        if (id !== request.current) return;
        setData(value);
        setLoading(false);
      },
      (err: unknown) => {
        if (id !== request.current) return;
        setError(errorMessage(err));
        setLoading(false);
      },
    );
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { data, error, loading, reload, setData };
}

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

export const OPTION_COUNT_KEY = "sbi-dm.optionCount";

/** The learner's 4/5 option setting, kept in localStorage. Falls back to the rules' default. */
export function useOptionCount(meta: Meta): [number, (count: number) => void] {
  const allowed = meta.serving.allowedOptionCounts;
  const read = () => {
    const stored = Number(globalThis.localStorage?.getItem(OPTION_COUNT_KEY));
    return allowed.includes(stored) ? stored : meta.serving.defaultOptionCount;
  };
  const [count, setCount] = useState(read);
  const update = useCallback(
    (next: number) => {
      if (!allowed.includes(next)) return;
      globalThis.localStorage?.setItem(OPTION_COUNT_KEY, String(next));
      setCount(next);
    },
    [allowed],
  );
  return [count, update];
}

export function percent(p: number): string {
  return `${Math.round(p * 100)}%`;
}
