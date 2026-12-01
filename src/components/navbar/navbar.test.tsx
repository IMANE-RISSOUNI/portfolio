// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { en } from "../../i18n/dictionaries/en";
import { Navbar } from "./navbar";

const profile = {
  name: "Imane Rissouni",
  email: "person@portfolio.test",
  linkedin: "https://linkedin.test/person",
};

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("renders the decorative owner logo alongside the visible name", () => {
  render(<Navbar {...profile} text={en} locale="en" />);
  const brand = screen.getByRole("link", { name: /Imane Rissouni/ });
  expect(brand.textContent).toContain(profile.name);
  expect(brand.querySelector('svg[aria-hidden="true"] #main')).not.toBeNull();
});

it("links the conversation action to Contact and closes the mobile menu", () => {
  render(<Navbar {...profile} text={en} locale="en" />);
  const toggle = screen.getByRole("button", { name: en.nav.open });
  fireEvent.click(toggle);
  const link = screen.getByRole("link", { name: en.nav.conversation });
  expect(link.getAttribute("href")).toBe("#contact");
  fireEvent.click(link);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});

it("toggles the mobile dropdown and closes after a section link", () => {
  render(<Navbar {...profile} text={en} locale="en" />);
  const toggle = screen.getByRole("button", { name: en.nav.open });
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(screen.getByRole("link", { name: en.nav.about }));
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});
