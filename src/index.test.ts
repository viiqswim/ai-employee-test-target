import { describe, it, expect } from "vitest";
import { formatDate, parseDate } from "./index.js";

describe("formatDate", () => {
  it("formats a date as YYYY-MM-DD", () => {
    expect(formatDate(new Date("2024-03-15"))).toBe("2024-03-15");
  });

  it("handles end-of-month dates", () => {
    expect(formatDate(new Date("2024-01-31"))).toBe("2024-01-31");
  });

  it("handles leap year dates", () => {
    expect(formatDate(new Date("2024-02-29"))).toBe("2024-02-29");
  });
});

describe("parseDate", () => {
  it("parses a valid YYYY-MM-DD string", () => {
    const result = parseDate("2024-03-15");
    expect(result.getUTCFullYear()).toBe(2024);
    expect(result.getUTCMonth()).toBe(2);
    expect(result.getUTCDate()).toBe(15);
  });

  it("throws on invalid date string", () => {
    expect(() => parseDate("not-a-date")).toThrow("Invalid date string");
  });

  it("round-trips with formatDate", () => {
    const original = "2024-02-29";
    expect(formatDate(parseDate(original))).toBe(original);
  });
});
