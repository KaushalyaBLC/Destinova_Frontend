import { useEffect, useState } from "react";

import academicWebm from "../assets/botimg/academic.webm";
import academicWebp from "../assets/botimg/academic.webp";
import academicStill from "../assets/botimg/academic-still.webp";
import botWebm from "../assets/botimg/bot.webm";
import botWebp from "../assets/botimg/bot.webp";
import botStill from "../assets/botimg/bot-still.webp";
import resultWebm from "../assets/botimg/result.webm";
import resultWebp from "../assets/botimg/result.webp";
import resultStill from "../assets/botimg/result-still.webp";
import searchWebm from "../assets/botimg/search.webm";
import searchWebp from "../assets/botimg/search.webp";
import searchStill from "../assets/botimg/search-still.webp";
import waitingWebm from "../assets/botimg/waitingbot.webm";
import waitingWebp from "../assets/botimg/waitingbot.webp";
import waitingStill from "../assets/botimg/waitingbot-still.webp";

// Each animation ships as a transparent VP9 WebM (~0.3-0.5 MB), an animated
// WebP fallback, and a still frame. These replaced 5-11 MB GIFs.
const ANIMATIONS = {
  academic: { webm: academicWebm, webp: academicWebp, still: academicStill, ratio: 1 },
  bot: { webm: botWebm, webp: botWebp, still: botStill, ratio: 1 },
  result: { webm: resultWebm, webp: resultWebp, still: resultStill, ratio: 294 / 360 },
  search: { webm: searchWebm, webp: searchWebp, still: searchStill, ratio: 1 },
  waiting: { webm: waitingWebm, webp: waitingWebp, still: waitingStill, ratio: 1 },
};

/**
 * Safari and every iOS browser (all WebKit) play WebM but ignore its alpha
 * channel, which would draw a black box. Only Blink and Gecko get the video.
 */
function supportsTransparentWebm() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  return !isIOS && /Chrome\/|Firefox\//.test(ua);
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export default function BotAnimation({ name, width = 300, alt = "", className, ...rest }) {
  const anim = ANIMATIONS[name];
  const [mode, setMode] = useState("still");

  useEffect(() => {
    if (prefersReducedMotion()) setMode("still");
    else setMode(supportsTransparentWebm() ? "video" : "image");
  }, []);

  if (!anim) return null;
  const height = Math.round(width * anim.ratio);
  const common = { width, height, className, ...rest };

  if (mode === "video") {
    return (
      <video
        {...common}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={anim.still}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        role={alt ? "img" : undefined}
      >
        <source src={anim.webm} type="video/webm" onError={() => setMode("image")} />
      </video>
    );
  }

  return (
    <img
      {...common}
      src={mode === "image" ? anim.webp : anim.still}
      alt={alt}
      decoding="async"
    />
  );
}
