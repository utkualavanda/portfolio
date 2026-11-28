import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import App from "./App";
import { navItems } from "./data/navigation";
import { portfolio } from "./data/portfolio";
import { renderWithTheme } from "./test/render";

describe("App", () => {
  it("renders the hero with the name and tagline", () => {
    renderWithTheme(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: `Hi, I'm ${portfolio.name}.` }),
    ).toBeInTheDocument();
    expect(screen.getByText(portfolio.tagline)).toBeInTheDocument();
  });

  it("renders a section for every navigation item", () => {
    renderWithTheme(<App />);
    for (const item of navItems) {
      const section = screen.getByRole("region", { name: item.label });
      expect(section).toHaveAttribute("id", item.href.slice(1));
    }
  });

  it("renders every project as a card", () => {
    renderWithTheme(<App />);
    const projects = screen.getByRole("region", { name: "Projects" });
    expect(within(projects).getAllByRole("article")).toHaveLength(portfolio.projects.length);
  });
});
