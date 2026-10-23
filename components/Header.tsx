"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import Mark from "./Mark";
import wordline from "@/public/images/wordline-ink.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("shanti:navigate", close);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("shanti:navigate", close);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Highlight the section that owns the middle of the screen
  const [current, setCurrent] = useState("top");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-screen]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const isCurrent = (href: string) => href === `#${current}` || (href === "#book" && current === "book");

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-sand">
      <div className="flex h-[var(--header)] items-center justify-between gap-6 px-[var(--gutter)] md:px-[calc(var(--gutter)+var(--pad)*0.5)]">
        <a href="#top" className="group flex items-center gap-3" aria-label="Shanti Wellness, back to top">
          <Mark className="h-9 w-auto transition-transform duration-500 group-hover:scale-105" />
          <Image src={wordline} alt="" className="h-[13px] w-auto sm:h-[15px]" preload />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={isCurrent(item.href) ? "true" : undefined}
              className={`link t-s ${isCurrent(item.href) ? "text-earth underline decoration-2 decoration-current underline-offset-[0.35em]" : ""}`}
            >
              {item.label}
            </a>
          ))}
          <a href="#book" aria-current={isCurrent("#book") ? "true" : undefined} className="btn min-h-[44px]">
            Book a session
          </a>
        </nav>

        <button
          type="button"
          className="t-s flex min-h-[44px] items-center px-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[var(--header)] bottom-0 bg-olive px-6 pt-10 pb-8 text-sand transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex h-full flex-col">
          <ul className="flex flex-col gap-3">
            {nav.map((item, i) => (
              <li
                key={item.label}
                className="transition-[transform,opacity] duration-700"
                style={{
                  transitionDelay: open ? `${80 + i * 60}ms` : "0ms",
                  transform: open ? "none" : "translateY(16px)",
                  opacity: open ? 1 : 0,
                }}
              >
                <a
                  href={item.href}
                  className="t-l block py-1"
                  onClick={() => setOpen(false)}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#book" className="btn btn-light mt-auto w-full" onClick={() => setOpen(false)}>
            Book a session
          </a>
        </nav>
      </div>
    </header>
  );
}
