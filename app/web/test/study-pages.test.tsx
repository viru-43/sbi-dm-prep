import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PILOT_BANNER } from "../src/components/Layout.tsx";
import { fakeApi, renderApp } from "./fake-api.tsx";

describe("mode banner", () => {
  it("shows the fixed pilot banner in pilot_review mode", async () => {
    renderApp("/", fakeApi("pilot_review"));
    expect(await screen.findByText(PILOT_BANNER)).toBeInTheDocument();
    expect(PILOT_BANNER).toBe("PILOT REVIEW: draft content");
  });

  it("shows no banner in production mode", async () => {
    renderApp("/", fakeApi("production"));
    await screen.findByRole("heading", { name: "Modules" });
    expect(screen.queryByText(PILOT_BANNER)).not.toBeInTheDocument();
  });

  it("explains how to start the server when it cannot be reached", async () => {
    renderApp("/", fakeApi("pilot_review", { meta: async () => Promise.reject(new Error("fetch failed")) }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Cannot reach the study server (fetch failed). Start everything with npm run dev.");
  });

  it("keeps trying while the server starts up", async () => {
    const api = fakeApi();
    api.meta.mockRejectedValueOnce(new Error("fetch failed")).mockRejectedValueOnce(new Error("fetch failed"));
    renderApp("/", api, { attempts: 5, delayMs: 1 });
    expect(await screen.findByRole("heading", { name: "Modules" })).toBeInTheDocument();
    expect(api.meta).toHaveBeenCalledTimes(3);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

describe("module map", () => {
  it("lists every module with its units and lessons, and puts an open practice card after each unit's lessons", async () => {
    renderApp("/", fakeApi());
    expect(await screen.findByRole("heading", { name: "Machine learning" })).toBeInTheDocument();
    expect(screen.queryByText("Lessons not written yet")).not.toBeInTheDocument();
    expect(screen.getByText(/2 modules and 5 lessons/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Unit 1\. Large Language Model concepts/ })).toHaveAttribute("href", "/modules/M09/units/1");
    expect(screen.getByRole("link", { name: /Unit 1\. Machine learning concepts/ })).toHaveAttribute("href", "/modules/M07/units/1");
    expect(screen.getByRole("link", { name: /Lesson 1\.2 Model size/ })).toHaveAttribute("href", "/lessons/M09-1.2");
    expect(screen.getByText(/15 questions · 1 of 2 lessons studied/)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Practise" }).map((a) => a.getAttribute("href"))).toEqual(["/practice/PS-M07-U1", "/practice/PS-M09-U1"]);
    expect(screen.getAllByRole("link", { name: "Module guide" }).map((a) => a.getAttribute("href"))).toEqual(["/modules/M07/guide", "/modules/M09/guide"]);
    const jump = screen.getByRole("navigation", { name: "Jump to a module" });
    expect(within(jump).getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["#module-M07", "#module-M09"]);
    expect(screen.getByText("pilot")).toBeInTheDocument();
    // The first unstudied lesson in the recommended order is offered first; nothing is locked.
    expect(screen.getByRole("link", { name: "M07 · Lesson 1.1: Learning from data" })).toHaveAttribute("href", "/lessons/M07-1.1");
    expect(document.querySelector("[aria-disabled], [disabled]")).toBeNull();
  });
});

describe("unit page", () => {
  it("shows the opening sections, lessons in order, the wrap-up and the practice set", async () => {
    renderApp("/modules/M09/units/1", fakeApi());
    expect(await screen.findByRole("heading", { level: 1, name: /Unit 1\. Large Language Model concepts/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The big picture" })).toBeInTheDocument();
    const lessons = screen.getByRole("region", { name: "Lessons" });
    expect(within(lessons).getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["/lessons/M09-1.1", "/lessons/M09-1.2"]);
    expect(screen.getByRole("heading", { name: "Unit wrap-up" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Unit 1 revision summary" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Practise" })).toHaveAttribute("href", "/practice/PS-M09-U1");
    expect(screen.getByRole("link", { name: "← Unit 0" })).toHaveAttribute("href", "/modules/M09/units/0");
    expect(screen.getByText("M09 · Generative AI and LLM fundamentals")).toBeInTheDocument();
  });

  it("asks the API for the unit of the module in the URL", async () => {
    const api = fakeApi();
    renderApp("/modules/M07/units/1", api);
    expect(await screen.findByRole("heading", { level: 1, name: /Unit 1\. Machine learning concepts/ })).toBeInTheDocument();
    expect(api.unit).toHaveBeenCalledWith("M07", 1);
    expect(screen.getByRole("link", { name: "Practise" })).toHaveAttribute("href", "/practice/PS-M07-U1");
  });
});

describe("lesson page", () => {
  it("renders badges, tags and markdown, and marks the lesson as studied", async () => {
    const api = fakeApi();
    renderApp("/lessons/M09-1.2", api);
    expect(await screen.findByRole("heading", { level: 1, name: "Model size" })).toBeInTheDocument();
    expect(screen.getByText("IMPLIED", { selector: ".badge" })).toBeInTheDocument();
    expect(screen.getByText("max L3")).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText("print('hi')").closest("pre")).not.toBeNull();
    expect(screen.getByLabelText("label EXPLANATION")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "What to learn" })).toHaveAttribute("href", "#what-to-learn");
    expect(screen.getByRole("heading", { name: "What to learn" })).toHaveAttribute("id", "what-to-learn");

    await userEvent.click(screen.getByRole("button", { name: "Mark as studied" }));
    expect(api.markStudied).toHaveBeenCalledWith("M09-1.2");
    expect(await screen.findByText("✓ Studied on 2026-12-05")).toBeInTheDocument();
    expect(screen.getByText(/2 of 2 lessons studied · open any time/)).toBeInTheDocument();
  });

  it("links the previous lesson, the unit wrap-up and the practice set from the last lesson of a unit", async () => {
    renderApp("/lessons/M09-1.2", fakeApi());
    await screen.findByRole("heading", { level: 1, name: "Model size" });
    expect(screen.getByRole("link", { name: "← Lesson 1.1" })).toHaveAttribute("href", "/lessons/M09-1.1");
    expect(screen.getByRole("link", { name: "Unit 1 wrap-up" })).toHaveAttribute("href", "/modules/M09/units/1#wrap-up");
    expect(screen.getByRole("link", { name: "Practice set PS-M09-U1" })).toHaveAttribute("href", "/practice/PS-M09-U1");
  });

  it("shows a lesson already studied without the button", async () => {
    renderApp("/lessons/M09-1.1", fakeApi());
    expect(await screen.findByText("✓ Studied on 2026-12-04")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Mark as studied" })).not.toBeInTheDocument();
  });
});

describe("optional boxes in a lesson", () => {
  it("renders the box inside the lesson body with its ENRICHMENT badge, and the lesson stays open", async () => {
    renderApp("/lessons/M07-1.1", fakeApi());
    const box = await screen.findByRole("note", { name: "Optional box: Graph learning" });
    expect(within(box).getByText("ENRICHMENT")).toHaveClass("badge-enrichment");
    expect(within(box).getByText("Optional: not required for DM readiness, no practice questions")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mark as studied" })).toBeEnabled();
  });
});

describe("progress page", () => {
  it("shows lesson progress, microtopic states and the ranked revision list", async () => {
    renderApp("/progress", fakeApi());
    expect(await screen.findByRole("heading", { name: "Microtopic states" })).toBeInTheDocument();
    const summary = screen.getByRole("list", { name: "Microtopics by state" });
    expect(within(summary).getByText("Learning").parentElement).toHaveTextContent("Learning 1");
    const microtopics = document.querySelector("table.microtopics") as HTMLElement;
    expect(within(microtopics).getAllByRole("row")).toHaveLength(5);
    const modules = document.querySelector("table.module-progress") as HTMLElement;
    expect(within(modules).getAllByRole("row").slice(1).map((r) => r.textContent)).toEqual([
      expect.stringMatching(/^M07 Machine learning0 \/ 1/),
      expect.stringMatching(/^M09 Generative AI and LLM fundamentals1 \/ 4/),
    ]);

    // The module filter narrows the practice sets, microtopics and state counts.
    await userEvent.selectOptions(screen.getByRole("combobox", { name: /Show module/ }), "M07");
    expect(within(microtopics).getAllByRole("row")).toHaveLength(2);
    expect(within(summary).getByText("Not started").parentElement).toHaveTextContent("Not started 1");
    expect(within(summary).getByText("Learning").parentElement).toHaveTextContent("Learning 0");
    expect(screen.queryByText("PS-M09-U1")).not.toBeInTheDocument();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: /Show module/ }), "");
    expect(within(microtopics).getAllByRole("row")).toHaveLength(5);
    const revision = document.querySelector("table.revision-list") as HTMLElement;
    expect(within(revision).getAllByRole("row").slice(1).map((r) => r.textContent)).toEqual([
      expect.stringContaining("S2.A.1.04"),
      expect.stringContaining("S2.A.1.02"),
    ]);
    expect(screen.getByText("1 (50%)")).toBeInTheDocument();
  });

  it("exports flags in pilot_review mode only", async () => {
    const api = fakeApi();
    renderApp("/progress", api);
    await userEvent.click(await screen.findByRole("button", { name: "Export flags" }));
    expect(await screen.findByText("2 flag(s) written to C:/data/pilot_review_feedback.csv")).toBeInTheDocument();

    renderApp("/progress", fakeApi("production"));
    await waitFor(() => expect(screen.getAllByRole("heading", { name: "Microtopic states" })).toHaveLength(2));
    expect(screen.getAllByRole("button", { name: "Export flags" })).toHaveLength(1);
  });
});

describe("mistake log", () => {
  it("lists wrong answers with tags and filters by tag", async () => {
    const api = fakeApi();
    renderApp("/mistakes", api);
    expect(await screen.findByText("Mistake stem")).toBeInTheDocument();
    expect(screen.getByText("Beta", { selector: ".wrong *, .wrong" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "✓ CONCEPT_GAP" })).toBeDisabled();
    expect(screen.getByRole("link", { name: "Try it again" })).toHaveAttribute("href", "/review/item/IT-10001");

    await userEvent.click(screen.getByRole("button", { name: /^MISREAD_QUESTION \(0\)/ }));
    await waitFor(() => expect(api.mistakes).toHaveBeenLastCalledWith("MISREAD_QUESTION"));
    await userEvent.click(screen.getByRole("button", { name: "All" }));
    await waitFor(() => expect(api.mistakes).toHaveBeenLastCalledWith(undefined));
  });
});

describe("module guide", () => {
  it("renders how to use the notes, the label legend and the final revision sheet", async () => {
    renderApp("/modules/M09/guide", fakeApi());
    expect(await screen.findByRole("heading", { name: "How to use these notes" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Label legend" })).toBeInTheDocument();
    expect(screen.getByLabelText("label FACT · SRC-xxx")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Module M09 final revision sheet (one page)" })).toBeInTheDocument();
  });
});
