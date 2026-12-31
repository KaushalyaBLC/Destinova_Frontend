import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

vi.mock("../services/api", async (importOriginal) => {
  const actual = await importOriginal();
  return { ...actual, default: { get: vi.fn() } };
});
// The floating chat bot and typewriter animations are not under test here.
vi.mock("./CareerBot", () => ({ default: () => null }));

import api from "../services/api";
import Industry from "./Industry";

const INDUSTRY = {
  industry: "IT",
  industry_name: "Information Technology",
  overview: { description: "Building software and systems.", importance: "Drives the digital economy." },
  industry_trends: [{ topic: "AI", description: "Automation everywhere." }],
  work_environment: [{ title: "Hybrid", description: "Office and remote." }],
  career_clusters: [
    { cluster_name: "Software Development" },
    { cluster_name: "Data & Analytics" },
  ],
  major_employers: ["WSO2", "Virtusa"],
  industry_regulations_and_policies: [{ title: "PDPA", description: "Personal data protection." }],
};

function renderAt(path) {
  const router = createMemoryRouter(
    [
      { path: "/career-vision/:industry", element: <Industry /> },
      { path: "/career-vision/industry/:cluster", element: <h1>Cluster page</h1> },
    ],
    { initialEntries: [path] }
  );
  render(
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
  return router;
}

beforeEach(() => {
  api.get.mockReset();
});

describe("Industry page", () => {
  it("loads the industry from the URL and renders it", async () => {
    api.get.mockResolvedValue({ data: INDUSTRY });
    renderAt("/career-vision/Information%20Technology");

    expect(await screen.findByRole("heading", { name: "Information Technology" })).toBeInTheDocument();
    expect(api.get).toHaveBeenCalledWith("/crystal/industry/Information%20Technology");
    expect(screen.getByText("Drives the digital economy.")).toBeInTheDocument();
    expect(screen.getByText("WSO2")).toBeInTheDocument();
  });

  it("opens a career cluster with an encoded URL", async () => {
    api.get.mockResolvedValue({ data: INDUSTRY });
    const router = renderAt("/career-vision/IT");

    await userEvent.click(await screen.findByText("Data & Analytics"));
    expect(await screen.findByRole("heading", { name: "Cluster page" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/career-vision/industry/Data%20%26%20Analytics");
  });

  it("shows a friendly error and recovers when Try again succeeds", async () => {
    api.get
      .mockRejectedValueOnce({ response: { status: 429 } })
      .mockResolvedValueOnce({ data: INDUSTRY });
    renderAt("/career-vision/IT");

    expect(await screen.findByRole("alert")).toHaveTextContent(/wait a minute/i);
    await userEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(await screen.findByRole("heading", { name: "Information Technology" })).toBeInTheDocument();
    expect(api.get).toHaveBeenCalledTimes(2);
  });
});
