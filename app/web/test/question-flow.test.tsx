import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { OPTION_COUNT_KEY } from "../src/context.tsx";
import { fakeApi, makeQuestion, renderApp } from "./fake-api.tsx";

afterEach(() => {
  vi.useRealTimers();
});

const question = () => screen.findByRole("article", { name: "Question" });

describe("question screen", () => {
  it("shows the stem, five options, the DRAFT tag and a Flag button in pilot_review", async () => {
    const api = fakeApi();
    renderApp("/practice/PS-M09-U1", api);
    const card = await question();
    expect(api.nextQuestion).toHaveBeenCalledWith("PS-M09-U1", 5);
    expect(within(card).getByText("IT-10001", { selector: "strong" })).toBeInTheDocument();
    expect(within(card).getAllByRole("radio", { name: /Alpha|Beta|Gamma|Delta|Epsilon/ })).toHaveLength(5);
    expect(within(card).getByText("DRAFT")).toBeInTheDocument();
    expect(within(card).getByRole("button", { name: "Flag" })).toBeInTheDocument();
    expect(within(card).getByText("Question 1 of 15")).toBeInTheDocument();
  });

  it("shows neither DRAFT nor Flag for an approved question in production", async () => {
    const api = fakeApi("production", { nextQuestion: async () => ({ done: false, ...makeQuestion("IT-1", 1, 5, null), mode: "production" }) });
    renderApp("/practice/PS-M09-U1", api);
    const card = await question();
    expect(within(card).queryByText("DRAFT")).not.toBeInTheDocument();
    expect(within(card).queryByRole("button", { name: "Flag" })).not.toBeInTheDocument();
  });

  it("explains why production serves nothing while items are drafts", async () => {
    const api = fakeApi("production", {
      nextQuestion: async () => ({
        done: true,
        mode: "production",
        setId: "PS-M09-U1",
        reason: "no servable items in production mode",
        counts: { total: 15, answered: 0, suspended: 0, notServable: 15 },
      }),
    });
    renderApp("/practice/PS-M09-U1", api);
    expect(await screen.findByText("No servable items in production mode.")).toBeInTheDocument();
    expect(screen.getByText(/serves only items whose status is exactly APPROVED/)).toBeInTheDocument();
  });

  it("needs an option and a confidence before it can be submitted, and supports the keyboard", async () => {
    const api = fakeApi();
    renderApp("/practice/PS-M09-U1", api);
    await question();
    const submit = screen.getByRole("button", { name: /Submit answer/ });
    expect(submit).toBeDisabled();
    await userEvent.keyboard("2");
    expect(screen.getByRole("radio", { name: /Beta/ })).toBeChecked();
    expect(submit).toBeDisabled();
    await userEvent.keyboard("{Enter}");
    expect(api.answer).not.toHaveBeenCalled();
    await userEvent.keyboard("u");
    expect(screen.getByRole("radio", { name: /Unsure/ })).toBeChecked();
    expect(submit).toBeEnabled();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(api.answer).toHaveBeenCalledTimes(1));
    expect(api.answer.mock.calls[0]![0]).toMatchObject({ itemId: "IT-10001", chosen: 1, optionsServed: 5, confidence: "unsure", activity: "topic_practice" });
    expect(typeof api.answer.mock.calls[0]![0].seconds).toBe("number");
  });

  it("switches to four options, keeps the setting, and serves the next question with it", async () => {
    const api = fakeApi();
    renderApp("/practice/PS-M09-U1", api);
    await question();
    await userEvent.click(screen.getByRole("radio", { name: "4" }));
    await waitFor(() => expect(api.nextQuestion).toHaveBeenLastCalledWith("PS-M09-U1", 4));
    expect(localStorage.getItem(OPTION_COUNT_KEY)).toBe("4");
    expect(await screen.findAllByRole("radio", { name: /Alpha|Beta|Gamma|Delta|Epsilon/ })).toHaveLength(4);
  });

  it("starts with the saved option count", async () => {
    localStorage.setItem(OPTION_COUNT_KEY, "4");
    const api = fakeApi();
    renderApp("/practice/PS-M09-U1", api);
    await question();
    expect(api.nextQuestion).toHaveBeenCalledWith("PS-M09-U1", 4);
  });

  it("turns the timer amber after 75 s and pauses it while the tab is hidden", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderApp("/practice/PS-M09-U1", fakeApi());
    await question();
    // Let the timer's effects run before moving the fake clock.
    await act(async () => {});
    const timer = screen.getByRole("timer");
    expect(timer).not.toHaveClass("timer-over");

    act(() => vi.advanceTimersByTime(70_000));
    expect(timer).toHaveTextContent("1:1");
    expect(timer).not.toHaveClass("timer-over");

    const visibility = vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    const pausedAt = timer.textContent;
    expect(pausedAt).toContain("(paused)");
    act(() => vi.advanceTimersByTime(60_000));
    expect(timer.textContent).toBe(pausedAt);

    visibility.mockReturnValue("visible");
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    act(() => vi.advanceTimersByTime(10_000));
    expect(timer).toHaveClass("timer-over");
    expect(timer.textContent).toMatch(/^1:2\d$/);
  });
});

describe("review screen", () => {
  const answerWrong = async () => {
    const api = fakeApi();
    renderApp("/practice/PS-M09-U1", api);
    await question();
    await userEvent.click(screen.getByRole("radio", { name: /Gamma/ }));
    await userEvent.click(screen.getByRole("radio", { name: /Sure/ }));
    await userEvent.click(screen.getByRole("button", { name: /Submit answer/ }));
    await screen.findByRole("region", { name: "Answer review" });
    return api;
  };

  it("shows the explanation, the wrong-option rationale and the lesson link", async () => {
    await answerWrong();
    const review = screen.getByRole("region", { name: "Answer review" });
    expect(within(review).getByRole("heading", { name: "Not quite" })).toBeInTheDocument();
    expect(within(review).getByText("Correct answer").closest("li")).toHaveTextContent("Alpha");
    expect(within(review).getByText("Your answer").closest("li")).toHaveTextContent("Gamma");
    expect(within(review).getByText(/Alpha is right because of/)).toBeInTheDocument();
    expect(within(review).getByLabelText("label FACT · SRC-107")).toBeInTheDocument();
    expect(within(review).getByText("That option confuses size with quality.")).toBeInTheDocument();
    expect(within(review).getByRole("link", { name: "Lesson 1.2: Model size" })).toHaveAttribute("href", "/lessons/M09-1.2");
    expect(within(review).getByTestId("grade")).toHaveTextContent("0 of 4");
  });

  it("regrades with the recognised toggle", async () => {
    const api = await answerWrong();
    await userEvent.click(screen.getByRole("checkbox", { name: "I recognised it after seeing the answer" }));
    expect(api.setRecognised).toHaveBeenCalledWith(1, true);
    await waitFor(() => expect(screen.getByTestId("grade")).toHaveTextContent("1 of 4"));
    await userEvent.click(screen.getByRole("checkbox", { name: "I recognised it after seeing the answer" }));
    expect(api.setRecognised).toHaveBeenLastCalledWith(1, false);
    await waitFor(() => expect(screen.getByTestId("grade")).toHaveTextContent("0 of 4"));
  });

  it("shows the server's refusal when the attempt can no longer be regraded", async () => {
    const api = fakeApi("pilot_review", { setRecognised: async () => Promise.reject(new Error("only the item's latest attempt can be changed")) });
    renderApp("/practice/PS-M09-U1", api);
    await question();
    await userEvent.keyboard("3s{Enter}");
    await userEvent.click(await screen.findByRole("checkbox", { name: "I recognised it after seeing the answer" }));
    expect(await screen.findByText("only the item's latest attempt can be changed")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "I recognised it after seeing the answer" })).not.toBeChecked();
  });

  it("tags the mistake with several error tags, showing each tag's action", async () => {
    const api = await answerWrong();
    expect(screen.getByText("re-teach + 3 new items in 48h")).toBeInTheDocument();
    expect(screen.getByText("slow-read drill")).toBeInTheDocument();
    expect(screen.getByText(/at least one tag on every wrong answer/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "CONCEPT_GAP" }));
    expect(api.tagMistake).toHaveBeenCalledWith(1, "CONCEPT_GAP");
    expect(await screen.findByRole("button", { name: "✓ CONCEPT_GAP" })).toHaveAttribute("aria-pressed", "true");
    api.tagMistake.mockResolvedValueOnce({ attemptId: 1, errorTag: "MISREAD_QUESTION", action: "slow-read drill", alreadyTagged: false, tags: ["CONCEPT_GAP", "MISREAD_QUESTION"] });
    await userEvent.click(screen.getByRole("button", { name: "MISREAD_QUESTION" }));
    expect(await screen.findByRole("button", { name: "✓ MISREAD_QUESTION" })).toBeInTheDocument();
    expect(screen.queryByText(/at least one tag on every wrong answer/)).not.toBeInTheDocument();
  });

  it("offers neither the toggle nor the tags for a correct answer, and Enter moves on", async () => {
    const api = fakeApi();
    renderApp("/practice/PS-M09-U1", api);
    await question();
    await userEvent.keyboard("1s{Enter}");
    expect(await screen.findByRole("heading", { name: "Correct" })).toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    expect(screen.queryByText("Why did you miss it? Pick every tag that applies.")).not.toBeInTheDocument();
    fireEvent.keyDown(document.body, { key: "Enter" });
    expect(await screen.findByText("Question 2 of 15")).toBeInTheDocument();
  });

  it("reports the set as done when every item is answered", async () => {
    renderApp("/practice/PS-M09-U1", fakeApi());
    await question();
    await userEvent.keyboard("1s{Enter}");
    await userEvent.click(await screen.findByRole("button", { name: /Next/ }));
    await screen.findByText("Question 2 of 15");
    await userEvent.keyboard("1s{Enter}");
    await userEvent.click(await screen.findByRole("button", { name: /Next/ }));
    expect(await screen.findByText("All items answered.")).toBeInTheDocument();
  });
});

describe("flag dialog", () => {
  it("needs a note for OTHER and sends the flag with the attempt after answering", async () => {
    const api = fakeApi();
    renderApp("/practice/PS-M09-U1", api);
    await question();
    await userEvent.keyboard("2s{Enter}");
    await screen.findByRole("region", { name: "Answer review" });
    await userEvent.click(screen.getByRole("button", { name: "Flag" }));
    const dialog = screen.getByRole("dialog", { name: "Flag IT-10001" });
    await userEvent.click(within(dialog).getByRole("radio", { name: /OTHER/ }));
    const send = within(dialog).getByRole("button", { name: "Send flag" });
    expect(send).toBeDisabled();
    await userEvent.type(within(dialog).getByRole("textbox"), "Typo in option B");
    await userEvent.click(send);
    expect(api.flag).toHaveBeenCalledWith("IT-10001", { flag: "OTHER", note: "Typo in option B", attemptId: 1 });
    expect(await within(dialog).findByText(/Flag saved/)).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Flagged ✓" })).toBeInTheDocument();
  });

  it("keeps typing inside the dialog away from the question shortcuts, and closes on Escape", async () => {
    const api = fakeApi();
    renderApp("/practice/PS-M09-U1", api);
    await question();
    await userEvent.click(screen.getByRole("button", { name: "Flag" }));
    const dialog = screen.getByRole("dialog");
    await userEvent.click(within(dialog).getByRole("radio", { name: /AMBIGUITY_REPORT/ }));
    await userEvent.type(within(dialog).getByRole("textbox"), "2 and 3 both fit");
    expect(screen.getByRole("radio", { name: /Beta/ })).not.toBeChecked();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(api.flag).not.toHaveBeenCalled();
  });

  it("warns that an ambiguity report suspends the item", async () => {
    renderApp("/practice/PS-M09-U1", fakeApi());
    await question();
    await userEvent.click(screen.getByRole("button", { name: "Flag" }));
    const dialog = screen.getByRole("dialog");
    await userEvent.click(within(dialog).getByRole("radio", { name: /AMBIGUITY_REPORT/ }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Send flag" }));
    expect(await within(dialog).findByText(/suspended and will not be served again/)).toBeInTheDocument();
  });
});

describe("spaced-repetition review", () => {
  it("serves due items one by one as srs_review answers", async () => {
    let due = ["IT-10005"];
    const api = fakeApi("pilot_review", {
      revision: async () => ({
        mode: "pilot_review",
        today: "2026-12-05",
        items: [
          {
            microtopicId: "S2.A.1.04",
            title: "Model size",
            priority: 1,
            state: "LEARNING",
            pMastery: 0.2,
            dueItems: due.map((itemId) => ({ itemId, dueDate: "2026-12-05", practiceSetId: "PS-M09-U1" })),
            lessonLink: null,
          },
        ],
      }),
    });
    api.answer.mockImplementation(async (body) => {
      due = [];
      const { answerFor } = await import("./fake-api.tsx");
      return answerFor(body, 9);
    });

    renderApp("/review", api);
    expect(await screen.findByText(/question due for spaced-repetition review/)).toHaveTextContent("1 question due");
    await userEvent.click(screen.getByRole("link", { name: "Start review" }));
    await question();
    expect(api.itemQuestion).toHaveBeenCalledWith("IT-10005", 5);
    await userEvent.keyboard("1g{Enter}");
    await waitFor(() => expect(api.answer).toHaveBeenCalledWith(expect.objectContaining({ itemId: "IT-10005", activity: "srs_review", confidence: "guess" })));
    await userEvent.click(await screen.findByRole("button", { name: /Next/ }));
    expect(await screen.findByText("No more reviews are due today.")).toBeInTheDocument();
  });

  it("retries one item from the mistake log once", async () => {
    const api = fakeApi();
    renderApp("/review/item/IT-10001", api);
    await question();
    expect(api.itemQuestion).toHaveBeenCalledWith("IT-10001", 5);
    await userEvent.keyboard("1s{Enter}");
    await userEvent.click(await screen.findByRole("button", { name: /Next/ }));
    expect(await screen.findByText("You have answered IT-10001 again.")).toBeInTheDocument();
    expect(api.answer).toHaveBeenCalledWith(expect.objectContaining({ activity: "srs_review" }));
  });
});
