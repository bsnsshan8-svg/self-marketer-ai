import { describe, expect, it } from "vitest";
import { clientResults } from "../lib/client-results";

describe("Supplied original PPC account facts", () => {
  it("keeps Tiptop at 570.99% ROAS and 3.3K conversions", () => {
    const result = clientResults.find(r => r.file === "tiptop");
    expect(result?.metric).toBe(570.99);
    expect(result?.conversions).toBe(3300);
    expect(result?.cost).toBeNull();
  });
  it("keeps VehicleRecovery999 at 1.9K conversions and £9.91", () => {
    const result = clientResults.find(r => r.file === "vehiclerecovery999");
    expect(result?.conversions).toBe(1900);
    expect(result?.cost).toBe(9.91);
  });
  it("keeps TowMates at 382 conversions and £16.03", () => {
    const result = clientResults.find(r => r.file === "towmates");
    expect(result?.conversions).toBe(382);
    expect(result?.cost).toBe(16.03);
  });
  it("keeps Lightest Touch at 692 conversions and £23.30", () => {
    const result = clientResults.find(r => r.file === "lighteststouch");
    expect(result?.conversions).toBe(692);
    expect(result?.cost).toBe(23.30);
  });
});