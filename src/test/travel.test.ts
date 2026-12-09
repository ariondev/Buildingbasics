import { describe, it, expect } from "vitest";
import { travelFee } from "../lib/travel";

describe("travelFee", () => {
  it("is free within 30 km", () => expect(travelFee(30)).toBe(0));
  it("charges return trip beyond 30 km at R6.50/km", () => expect(travelFee(110)).toBe(1040));
});
