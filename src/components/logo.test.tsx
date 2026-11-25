// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Logo } from "./logo";

it("renders two themed groups and is decorative by default", () => {
  const html = renderToStaticMarkup(<Logo />);
  expect(html).toContain('width="32"');
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain('focusable="false"');
  expect(html).toContain('<g id="main" fill="var(--logo-main)"><path');
  expect(html).toContain('<g id="accent" fill="var(--logo-accent)"><path');
});

it("exposes an accessible name and supports custom sizing", () => {
  const { getByRole, unmount } = render(
    <Logo size={48} className="custom-logo" title="Imane Rissouni" />,
  );
  const logo = getByRole("img", { name: "Imane Rissouni" });
  expect(logo.getAttribute("width")).toBe("48");
  expect(logo.getAttribute("class")).toBe("custom-logo");
  expect(logo.getAttribute("aria-hidden")).toBeNull();
  unmount();
});
