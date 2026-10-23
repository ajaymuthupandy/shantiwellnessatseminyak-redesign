"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, links } from "@/lib/content";
import Mark from "./Mark";

// Tiles that span two columns need a wider source than the rest
const tileSizes: Record<string, string> = {
  b: "(min-width: 1024px) 50vw, 50vw",
  f: "(min-width: 1024px) 25vw, 100vw",
};

const settings = ["Deck yoga", "Studio classes", "Pool fitness"];

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback((d: number) => setIndex((i) => (i + d + gallery.length) % gallery.length), []);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [step]);

  const current = gallery[index];

  return (
    <section id="gallery" data-screen aria-labelledby="gallery-title" className="screen">
      <div data-clip-group className="gallery-grid grid gap-[var(--gutter)]">
        <div data-reveal-group className="flex flex-col justify-between gap-8 bg-olive-deep p-[var(--pad)] text-sand" style={{ gridArea: "h" }}>
          <h2 id="gallery-title" data-reveal className="t-l">
            Our people
          </h2>
          <div data-reveal className="flex items-center gap-[clamp(16px,1.6vw,28px)]">
            <Mark color="var(--sand)" className="h-[clamp(56px,11vh,112px)] w-auto shrink-0" />
            <ul className="t-s grid gap-[clamp(4px,1vh,10px)]">
              {settings.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5">
            <p data-reveal className="t-s max-w-[28ch]">
              Joy and connection from our yoga and aquatic classes.
            </p>
            <a
              data-reveal
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link t-s self-start"
            >
              {links.instagramHandle} ↗
            </a>
          </div>
        </div>

        {gallery.map((g, i) => (
          <button
            key={g.area}
            type="button"
            data-clip
            onClick={() => open(i)}
            className="group relative min-h-0 overflow-hidden bg-sand-2"
            style={{ gridArea: g.area }}
            aria-label={`Open photo: ${g.alt}`}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes={tileSizes[g.area] ?? "(min-width: 1024px) 25vw, 50vw"}
              placeholder="blur"
              className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="m-auto h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-sand backdrop:bg-ink/80"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        aria-label="Photo viewer"
      >
        <div className="grid h-full grid-rows-[1fr_auto]" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
          <div className="relative m-4 md:m-10">
            <Image key={index} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="t-s flex items-center justify-between gap-4 px-4 pb-4 md:px-10 md:pb-8">
            <button type="button" className="btn btn-light min-h-11" onClick={() => step(-1)}>
              ← Previous
            </button>
            <p className="hidden text-center md:block">{current.alt}</p>
            <div className="flex gap-3">
              <button type="button" className="btn btn-light min-h-11" onClick={() => step(1)}>
                Next →
              </button>
              <button type="button" className="btn min-h-11" onClick={() => dialog.current?.close()}>
                Close
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
