import { describe, expect, it } from "vitest";

import {
  getHyperswitchAmountFromSaleorMoney,
  getSaleorAmountFromHyperswitchAmount,
} from "./currencies";

describe("Hyperswitch currency conversion", () => {
  describe.each(["BHD", "IQD", "JOD", "KWD", "LYD", "OMR", "TND"])("%s", (currency) => {
    it("converts between major and minor units using three decimal places", () => {
      expect(getHyperswitchAmountFromSaleorMoney(12.345, currency)).toBe(12345);
      expect(getSaleorAmountFromHyperswitchAmount(12345, currency)).toBe(12.345);
    });
  });

  it.each([
    ["USD", 12.34, 1234],
    ["INR", 10, 1000],
    ["JPY", 1234, 1234],
    ["kwd", 1.5, 1500],
  ])("converts %s amounts in both directions", (currency, major, minor) => {
    expect(getHyperswitchAmountFromSaleorMoney(major, currency)).toBe(minor);
    expect(getSaleorAmountFromHyperswitchAmount(minor, currency)).toBe(major);
  });
});
