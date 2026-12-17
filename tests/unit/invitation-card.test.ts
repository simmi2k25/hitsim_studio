import { describe, expect, it } from "vitest";
import { fitNameSize } from "@/features/invitation-renderer/invitation-card";

const script = { size: 14, charWidth: 0.5 };

describe("fitNameSize", () => {
  it("keeps the design's size for short names", () => {
    expect(fitNameSize(["Dino", "Ras"], script, 20)).toBe(14);
  });

  it("shrinks long names so the longer one fits on one line", () => {
    const size = fitNameSize(["Ras Malai", "Dino"], script, 22);
    expect(size).toBeLessThan(14);
    expect("Ras Malai".length * script.charWidth * size).toBeLessThanOrEqual(100 - 2 * 22);
  });

  it("never goes below a legible minimum", () => {
    expect(fitNameSize(["Venkatalakshmi Subramanian"], script, 22)).toBeCloseTo(14 * 0.55);
  });
});
