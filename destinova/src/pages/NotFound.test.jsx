import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import NotFound from "./NotFound";

describe("NotFound page", () => {
  it("is shown for unknown routes and links back home", async () => {
    const router = createMemoryRouter(
      [
        { path: "/", element: <h1>Home</h1> },
        { path: "*", element: <NotFound /> },
      ],
      { initialEntries: ["/no-such-page"] }
    );
    render(
      <HelmetProvider>
        <RouterProvider router={router} />
      </HelmetProvider>
    );

    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /back to home/i }));
    expect(await screen.findByRole("heading", { name: "Home" })).toBeInTheDocument();
  });
});
