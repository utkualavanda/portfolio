import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vite-plus/test";
import { renderWithTheme } from "../test/render";
import ThemeToggle from "./ThemeToggle";

describe("ThemeToggle", () => {
  it("switches between light and dark mode", async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemeToggle />);

    const toLight = screen.queryByRole("button", { name: "Switch to light mode" });
    const first = toLight ?? screen.getByRole("button", { name: "Switch to dark mode" });
    const nextLabel = toLight ? "Switch to dark mode" : "Switch to light mode";

    await user.click(first);
    expect(await screen.findByRole("button", { name: nextLabel })).toBeInTheDocument();
  });
});
