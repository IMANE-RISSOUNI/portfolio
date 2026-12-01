import { expect, it } from "vitest";
import { nextTheme, resolveTheme } from "./theme";

it.each([null, "system", "invalid"])(
  "follows the device with preference %s",
  (saved) => {
    expect(resolveTheme(saved, true)).toBe("dark");
    expect(resolveTheme(saved, false)).toBe("light");
  },
);

it("toggles directly between light and dark and honors a saved choice", () => {
  expect(nextTheme("light")).toBe("dark");
  expect(nextTheme("dark")).toBe("light");
  expect(resolveTheme("light", true)).toBe("light");
  expect(resolveTheme("dark", false)).toBe("dark");
});
