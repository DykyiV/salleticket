import { describe, expect, it } from "vitest";
import { daysAround, lastSearchDay } from "@/lib/trips/searchDays";

describe("the last day a search is sent for", () => {
  it("is two years after today", () => {
    expect(lastSearchDay("2026-12-02")).toBe("2028-12-02");
  });
});

describe("days offered above the results", () => {
  it("are the week around the chosen day, with the day before and the day after", () => {
    expect(daysAround("2026-12-20", "2026-12-02")).toEqual({
      days: ["2026-12-17", "2026-12-18", "2026-12-19", "2026-12-20", "2026-12-21", "2026-12-22", "2026-12-23"],
      prev: "2026-12-19",
      next: "2026-12-21",
    });
  });

  it("do not go before today", () => {
    const { days, prev } = daysAround("2026-12-02", "2026-12-02");
    expect(days[0]).toBe("2026-12-02");
    expect(prev).toBeNull();
  });

  it("do not go past the last searched day", () => {
    const { days, next } = daysAround("2028-12-02", "2026-12-02");
    expect(days.at(-1)).toBe("2028-12-02");
    expect(next).toBeNull();
  });

  // 02.12.2026: a crawler following «next day» had walked to 2033, one Grandes Tour search per page.
  it("are none around a day that is not searched", () => {
    expect(daysAround("2033-05-01", "2026-12-02")).toEqual({ days: [], prev: null, next: null });
  });
});
