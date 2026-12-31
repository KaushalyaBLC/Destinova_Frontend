import { describe, expect, it } from "vitest";
import { getErrorMessage, segment } from "./api";

describe("segment", () => {
  it("URL-encodes path segments", () => {
    expect(segment("Information Technology")).toBe("Information%20Technology");
    expect(segment("R&D / Labs")).toBe("R%26D%20%2F%20Labs");
  });

  it("trims and tolerates empty values", () => {
    expect(segment("  Nursing  ")).toBe("Nursing");
    expect(segment(undefined)).toBe("");
    expect(segment(null)).toBe("");
  });
});

describe("getErrorMessage", () => {
  const withStatus = (status) => ({ response: { status } });

  it("explains a network failure", () => {
    expect(getErrorMessage(new Error("Network Error"))).toMatch(/couldn't reach/i);
  });

  it("explains a timeout", () => {
    expect(getErrorMessage({ code: "ECONNABORTED" })).toMatch(/longer than expected/i);
  });

  it.each([
    [429, /wait a minute/i],
    [404, /couldn't find/i],
    [400, /isn't valid/i],
    [500, /went wrong on our side/i],
    [502, /went wrong on our side/i],
  ])("maps HTTP %i to a friendly message", (status, pattern) => {
    expect(getErrorMessage(withStatus(status))).toMatch(pattern);
  });
});
