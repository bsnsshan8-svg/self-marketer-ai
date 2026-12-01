import { describe, expect, it } from "vitest";
import { coinYawDegrees } from "../lib/coin-motion";

describe("Readable coin motion", () => {
  it("rests facing the front", () => {
    expect(coinYawDegrees(0, 0)).toBe(0);
  });
  it("limits idle sway to plus or minus 25 degrees", () => {
    expect(coinYawDegrees(4, 0)).toBe(25);
    expect(coinYawDegrees(12, 0)).toBe(-25);
    for (let seconds = 0; seconds <= 64; seconds += 0.1) {
      expect(Math.abs(coinYawDegrees(seconds, 0))).toBeLessThanOrEqual(25);
    }
  });
  it("adds one complete upright yaw spin across the scroll range", () => {
    expect(coinYawDegrees(0, 0.5)).toBe(180);
    expect(coinYawDegrees(0, 1)).toBe(360);
  });
});