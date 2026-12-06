import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes } from "react-router";
import type { Api, Meta } from "./api.ts";
import { ErrorBox, Loading } from "./components/common.tsx";
import { Layout } from "./components/Layout.tsx";
import { AppContext, errorMessage } from "./context.tsx";
import { GuidePage } from "./pages/GuidePage.tsx";
import { LessonPage } from "./pages/LessonPage.tsx";
import { MistakesPage } from "./pages/MistakesPage.tsx";
import { ModuleMap } from "./pages/ModuleMap.tsx";
import { PracticePage, ReviewItemPage, ReviewSessionPage } from "./pages/PracticePages.tsx";
import { ProgressPage } from "./pages/ProgressPage.tsx";
import { ReviewPage } from "./pages/ReviewPage.tsx";
import { UnitPage } from "./pages/UnitPage.tsx";

export interface StartupRetry {
  /** How many times to retry /api/meta before showing an error (the server needs a few seconds to verify content). */
  readonly attempts: number;
  readonly delayMs: number;
}

/** The app without its router, so tests can wrap it in a MemoryRouter. */
export function App({ api, startupRetry = { attempts: 15, delayMs: 1000 } }: { api: Api; startupRetry?: StartupRetry }) {
  const [meta, setMeta] = useState<Meta | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const retries = useRef(0);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    setError(null);
    api.meta().then(
      (value) => {
        if (!cancelled) setMeta(value);
      },
      (err: unknown) => {
        if (cancelled) return;
        if (retries.current < startupRetry.attempts) {
          retries.current++;
          timer = setTimeout(() => setAttempt((a) => a + 1), startupRetry.delayMs);
        } else {
          setError(errorMessage(err));
        }
      },
    );
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [api, attempt, startupRetry.attempts, startupRetry.delayMs]);

  if (error) {
    return (
      <main className="page">
        <ErrorBox message={`Cannot reach the study server (${error}). Start everything with npm run dev.`} onRetry={() => {
            retries.current = startupRetry.attempts;
            setAttempt((a) => a + 1);
          }} />
      </main>
    );
  }
  if (!meta) return <Loading what="Starting" />;

  return (
    <AppContext.Provider value={{ api, meta }}>
      <Layout>
        <Routes>
          <Route path="/" element={<ModuleMap />} />
          <Route path="/modules/:moduleId/guide" element={<GuidePage />} />
          <Route path="/modules/:moduleId/units/:unit" element={<UnitPage />} />
          <Route path="/lessons/:id" element={<LessonPage />} />
          <Route path="/practice/:setId" element={<PracticePage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/review/session" element={<ReviewSessionPage />} />
          <Route path="/review/item/:itemId" element={<ReviewItemPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/mistakes" element={<MistakesPage />} />
          <Route
            path="*"
            element={
              <p>
                Page not found. <Link to="/">Back to the modules</Link>.
              </p>
            }
          />
        </Routes>
      </Layout>
    </AppContext.Provider>
  );
}
