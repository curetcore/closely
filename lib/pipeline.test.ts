import { describe, expect, it } from "vitest";
import { groupByStage, pipelineValue, planStageMove, weightedForecast, wonInMonth } from "./pipeline";

describe("pipelineValue", () => {
  it("adds up open deals only", () => {
    const deals = [
      { stage: "LEAD" as const, valueCents: 100_00 },
      { stage: "PROPOSAL" as const, valueCents: 250_00 },
      { stage: "WON" as const, valueCents: 1_000_00 },
      { stage: "LOST" as const, valueCents: 500_00 },
    ];
    expect(pipelineValue(deals)).toBe(350_00);
  });

  it("is zero for an empty pipeline", () => {
    expect(pipelineValue([])).toBe(0);
  });
});

describe("weightedForecast", () => {
  it("weights each open deal by its stage", () => {
    const deals = [
      { stage: "LEAD" as const, valueCents: 1_000_00 }, // 10% → 100
      { stage: "QUALIFIED" as const, valueCents: 1_000_00 }, // 30% → 300
      { stage: "PROPOSAL" as const, valueCents: 1_000_00 }, // 60% → 600
    ];
    expect(weightedForecast(deals)).toBe(1_000_00);
  });

  it("leaves out won and lost deals; they're no longer a forecast", () => {
    const deals = [
      { stage: "WON" as const, valueCents: 5_000_00 },
      { stage: "LOST" as const, valueCents: 5_000_00 },
      { stage: "PROPOSAL" as const, valueCents: 100_00 },
    ];
    expect(weightedForecast(deals)).toBe(60_00);
  });

  it("rounds to whole cents", () => {
    expect(weightedForecast([{ stage: "LEAD", valueCents: 5 }])).toBe(1);
  });
});

describe("groupByStage", () => {
  it("keeps every stage, even empty ones", () => {
    const groups = groupByStage([{ id: "a", stage: "QUALIFIED" as const }]);
    expect(Object.keys(groups)).toEqual(["LEAD", "QUALIFIED", "PROPOSAL", "WON", "LOST"]);
    expect(groups.QUALIFIED).toHaveLength(1);
    expect(groups.LEAD).toEqual([]);
  });
});

describe("planStageMove", () => {
  const now = new Date("2026-11-20T15:00:00Z");

  it("returns null when the stage doesn't change", () => {
    expect(planStageMove({ stage: "LEAD", closedAt: null }, "LEAD", now)).toBeNull();
  });

  it("stamps closedAt when a deal is won", () => {
    expect(planStageMove({ stage: "PROPOSAL", closedAt: null }, "WON", now)).toEqual({
      stage: "WON",
      closedAt: now,
    });
  });

  it("stamps closedAt when a deal is lost", () => {
    expect(planStageMove({ stage: "LEAD", closedAt: null }, "LOST", now)?.closedAt).toEqual(now);
  });

  it("clears closedAt when a closed deal is reopened", () => {
    const closed = new Date("2026-10-01T00:00:00Z");
    expect(planStageMove({ stage: "LOST", closedAt: closed }, "QUALIFIED", now)).toEqual({
      stage: "QUALIFIED",
      closedAt: null,
    });
  });
});

describe("wonInMonth", () => {
  const now = new Date("2026-11-20T15:00:00Z");

  it("counts deals won in the current month", () => {
    const deals = [
      { stage: "WON" as const, valueCents: 500_00, closedAt: new Date("2026-11-02T10:00:00Z") },
      { stage: "WON" as const, valueCents: 300_00, closedAt: new Date("2026-11-30T23:59:00Z") },
      { stage: "WON" as const, valueCents: 900_00, closedAt: new Date("2026-10-31T23:59:00Z") },
      { stage: "LOST" as const, valueCents: 100_00, closedAt: new Date("2026-11-05T10:00:00Z") },
      { stage: "PROPOSAL" as const, valueCents: 100_00, closedAt: null },
    ];
    expect(wonInMonth(deals, now)).toEqual({ count: 2, valueCents: 800_00 });
  });

  it("ignores the same month in another year", () => {
    const deals = [{ stage: "WON" as const, valueCents: 100_00, closedAt: new Date("2025-11-10T00:00:00Z") }];
    expect(wonInMonth(deals, now)).toEqual({ count: 0, valueCents: 0 });
  });
});
