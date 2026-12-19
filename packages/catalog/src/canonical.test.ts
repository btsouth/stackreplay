import { describe, expect, it } from "vitest";
import { canonicalDecimal } from "./canonical.js";

describe("canonicalDecimal", () => {
  it.each([
    ["0", "0"],
    ["1200", "1200"],
    ["0.000", "0"],
    ["1200.000", "1200"],
    ["12.0003000", "12.0003"],
    ["0.00001", "0.00001"],
    ["9007199254740993.0100", "9007199254740993.01"],
  ])("normalizes %s without rounding", (value, expected) => {
    expect(canonicalDecimal(value)).toBe(expected);
  });

  it("preserves a long run of zeros before the final nonzero digit", () => {
    const value = `1.${"0".repeat(100_000)}1`;
    expect(canonicalDecimal(`${value}00`)).toBe(value);
  });
});
