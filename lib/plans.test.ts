import { describe, expect, it } from "vitest";
import { canAddContacts, canAddSeat, isTrialOver, planForSubscription, trialEndsAt } from "./plans";

describe("canAddSeat", () => {
  it("allows a seat while under the limit", () => {
    expect(canAddSeat("STARTER", { members: 2, pendingInvites: 0 })).toBe(true);
  });

  it("counts pending invites as seats", () => {
    expect(canAddSeat("STARTER", { members: 2, pendingInvites: 1 })).toBe(false);
  });

  it("stops at the trial's two seats", () => {
    expect(canAddSeat("TRIAL", { members: 1, pendingInvites: 0 })).toBe(true);
    expect(canAddSeat("TRIAL", { members: 2, pendingInvites: 0 })).toBe(false);
  });

  it("gives the team plan ten seats", () => {
    expect(canAddSeat("TEAM", { members: 9, pendingInvites: 0 })).toBe(true);
    expect(canAddSeat("TEAM", { members: 10, pendingInvites: 0 })).toBe(false);
  });
});

describe("canAddContacts", () => {
  it("allows filling the plan exactly", () => {
    expect(canAddContacts("TRIAL", 249)).toBe(true);
    expect(canAddContacts("TRIAL", 250)).toBe(false);
  });

  it("checks a batch as a whole", () => {
    expect(canAddContacts("STARTER", 1_990, 10)).toBe(true);
    expect(canAddContacts("STARTER", 1_990, 11)).toBe(false);
  });
});

describe("trial", () => {
  const created = new Date("2026-11-01T12:00:00Z");

  it("ends fourteen days after the workspace is created", () => {
    expect(trialEndsAt(created).toISOString()).toBe("2026-11-15T12:00:00.000Z");
  });

  it("is over only for workspaces still on the trial plan", () => {
    const later = new Date("2026-11-20T00:00:00Z");
    expect(isTrialOver({ plan: "TRIAL", createdAt: created }, later)).toBe(true);
    expect(isTrialOver({ plan: "STARTER", createdAt: created }, later)).toBe(false);
    expect(isTrialOver({ plan: "TRIAL", createdAt: created }, new Date("2026-11-10T00:00:00Z"))).toBe(false);
  });
});

describe("planForSubscription", () => {
  const prices = { starter: "price_starter", team: "price_team" };

  it("maps active subscriptions to their plan", () => {
    expect(planForSubscription({ status: "active", priceId: "price_starter" }, prices)).toBe("STARTER");
    expect(planForSubscription({ status: "trialing", priceId: "price_team" }, prices)).toBe("TEAM");
  });

  it("keeps the plan while a payment is being retried", () => {
    expect(planForSubscription({ status: "past_due", priceId: "price_team" }, prices)).toBe("TEAM");
  });

  it("falls back to trial limits when the subscription ends", () => {
    expect(planForSubscription({ status: "canceled", priceId: "price_team" }, prices)).toBe("TRIAL");
    expect(planForSubscription({ status: "unpaid", priceId: "price_team" }, prices)).toBe("TRIAL");
    expect(planForSubscription(null, prices)).toBe("TRIAL");
  });

  it("doesn't grant a plan for an unknown price", () => {
    expect(planForSubscription({ status: "active", priceId: "price_other" }, prices)).toBe("TRIAL");
  });
});
