"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const headerHeight = () =>
  parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header")) || 68;

/** Sections are one screen each on desktop-height windows; snap to them there. */
const FITTED = "(min-width: 1024px) and (min-height: 620px)";

export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ lerp: 0.1, wheelMultiplier: 1 });

    const tick = (time: number) => lenis?.raf(time * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Snap points: the top of every screen, plus the very end (footer).
    // When a scroll settles, move one step in the direction the visitor scrolled,
    // so a small nudge goes to the next section instead of springing back.
    const fitted = window.matchMedia(FITTED);
    let snaps: number[] = [];
    let anchor = 0;
    let auto = false;
    let settleTimer = 0;
    const buildSnaps = () => {
      const h = headerHeight();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      snaps = [...document.querySelectorAll<HTMLElement>("[data-screen]")]
        .map((el) => Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - h)))
        .concat(Math.round(max));
      snaps = [...new Set(snaps)].sort((a, b) => a - b);
      anchor = snaps.reduce((best, v) => (Math.abs(v - window.scrollY) < Math.abs(best - window.scrollY) ? v : best), 0);
    };
    const goTo = (y: number) => {
      if (!lenis) return;
      auto = true;
      anchor = y;
      lenis.scrollTo(y, {
        duration: 0.95,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        onComplete: () => {
          auto = false;
        },
      });
    };
    const settle = () => {
      if (!lenis || auto || !fitted.matches || !snaps.length) return;
      if (document.querySelector("dialog[open]")) return;
      const y = window.scrollY;
      const d = y - anchor;
      if (Math.abs(d) < 2) return;
      const reach = window.innerHeight * 0.85;
      const target =
        d > 0
          ? (snaps.find((v) => v > anchor && v >= y - reach) ?? snaps[snaps.length - 1])
          : ([...snaps].reverse().find((v) => v < anchor && v <= y + reach) ?? 0);
      goTo(target);
    };
    lenis?.on("scroll", () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 140);
    });
    buildSnaps();
    const onResize = () => buildSnaps();
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    fitted.addEventListener("change", onResize);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id === "#" || id === "#top" ? document.getElementById("top") : document.querySelector<HTMLElement>(id);
      if (!target) return;
      e.preventDefault();
      const y = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - headerHeight()));
      if (lenis) goTo(y);
      else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", id === "#top" ? location.pathname : id);
      window.dispatchEvent(new CustomEvent("shanti:navigate"));
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      fitted.removeEventListener("change", onResize);
      window.clearTimeout(settleTimer);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
