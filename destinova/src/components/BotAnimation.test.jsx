import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import BotAnimation from "./BotAnimation";

const CHROME = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const FIREFOX = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0";
const IPHONE_SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
const IPHONE_CHROME = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0 Mobile/15E148 Safari/604.1";
const MAC_SAFARI = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15";

const setUserAgent = (ua) => vi.spyOn(window.navigator, "userAgent", "get").mockReturnValue(ua);
const setReducedMotion = (reduce) =>
  vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
    matches: reduce && query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }));

afterEach(() => vi.restoreAllMocks());

describe("BotAnimation", () => {
  it.each([
    ["Chrome", CHROME],
    ["Firefox", FIREFOX],
  ])("plays the transparent WebM video in %s", async (_, ua) => {
    setUserAgent(ua);
    const { container } = render(<BotAnimation name="search" alt="Nova Bot" />);
    const video = await screen.findByRole("img", { name: "Nova Bot" });
    expect(video.tagName).toBe("VIDEO");
    expect(video).toHaveAttribute("loop");
    expect(video.muted).toBe(true);
    expect(container.querySelector("source").getAttribute("src")).toMatch(/search\.webm/);
  });

  it.each([
    ["iPhone Safari", IPHONE_SAFARI],
    ["iPhone Chrome (WebKit)", IPHONE_CHROME],
    ["macOS Safari", MAC_SAFARI],
  ])("falls back to animated WebP in %s, which ignores WebM alpha", async (_, ua) => {
    setUserAgent(ua);
    render(<BotAnimation name="search" alt="Nova Bot" />);
    const img = await screen.findByRole("img", { name: "Nova Bot" });
    expect(img.tagName).toBe("IMG");
    await vi.waitFor(() => expect(img.getAttribute("src")).toMatch(/search\.webp/));
    expect(img.getAttribute("src")).not.toMatch(/still/);
  });

  it("shows a still frame when the user prefers reduced motion", async () => {
    setUserAgent(CHROME);
    setReducedMotion(true);
    render(<BotAnimation name="bot" alt="Nova Bot" />);
    const img = await screen.findByRole("img", { name: "Nova Bot" });
    expect(img.tagName).toBe("IMG");
    expect(img.getAttribute("src")).toMatch(/bot-still\.webp/);
  });

  it("keeps the aspect ratio of the source animation", () => {
    setReducedMotion(true);
    render(<BotAnimation name="result" alt="Result" width={300} />);
    const img = screen.getByRole("img", { name: "Result" });
    expect(img).toHaveAttribute("width", "300");
    expect(img).toHaveAttribute("height", "245");
  });

  it("renders nothing for an unknown animation", () => {
    const { container } = render(<BotAnimation name="nope" />);
    expect(container).toBeEmptyDOMElement();
  });
});
