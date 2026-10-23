"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { heroImages, links } from "@/lib/content";
import { MARK_H, MARK_W, markBars, markDoor } from "./Mark";

gsap.registerPlugin(useGSAP);

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;

const practices = [
  { label: "Private yoga", practice: 0 },
  { label: "Home physiotherapy", practice: 1 },
  { label: "Aquatic fitness", practice: 2 },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = root.current!.querySelector<HTMLElement>(".hero-stage")!;
        const gate = root.current!.querySelector<HTMLElement>(".hero-gate")!;
        const bars = gsap.utils.toArray<HTMLElement>(".gate-bar");
        const top = bars.slice(0, 3);
        const bottom = bars.slice(3);
        const slides = gsap.utils.toArray<HTMLElement>(".hero-slide");

        // The photograph starts inside the mark's doorway, then the door opens to the whole hero
        const s = stage.getBoundingClientRect();
        const g = gate.getBoundingClientRect();
        const k = g.width / MARK_W;
        const left = g.left - s.left + markDoor.x * k;
        const topY = g.top - s.top + markDoor.y * k;
        const door = `inset(${topY}px ${s.width - left - markDoor.w * k}px ${s.height - topY - markDoor.h * k}px ${left}px)`;
        gsap.set(".hero-photo", { clipPath: door });

        const tl = gsap.timeline({ delay: 0.1 });
        tl.fromTo([...top].reverse().concat(bottom), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "expo.out", stagger: 0.05 })
          .to(".hero-photo", { clipPath: "inset(0px 0px 0px 0px)", duration: 1.3, ease: "expo.inOut" }, 0.45)
          .to(top, { yPercent: -300, autoAlpha: 0, duration: 0.9, ease: "power3.in", stagger: 0.04 }, 0.45)
          .to(bottom, { yPercent: 300, autoAlpha: 0, duration: 0.9, ease: "power3.in", stagger: -0.04 }, 0.45)
          .fromTo(slides[0], { scale: 1.2 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0.45)
          .fromTo(".hero-line", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.08 }, 0.7)
          .fromTo("[data-hero-in]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.07 }, 0.85);

        // Signature move: the photograph shifts like light in a room
        let i = 0;
        const loop = gsap.delayedCall(6, function next() {
          if (!document.hidden && slides.length > 1) {
            const nxt = slides[(i = (i + 1) % slides.length)];
            gsap.set(slides, { zIndex: 1 });
            gsap.set(nxt, { zIndex: 2 });
            gsap.fromTo(nxt, { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 1.8, ease: "sine.inOut" });
          }
          loop.restart(true);
        });
        tl.add(() => loop.restart(true));
        return () => loop.kill();
      });
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} data-screen aria-label="Welcome" className="screen">
      <div className="hero-stage relative flex min-h-[88svh] flex-col overflow-hidden bg-earth text-sand lg:min-h-[560px]">
        {/* The doorway mark, centred, before it opens */}
        <div
          aria-hidden
          className="hero-gate pointer-events-none absolute top-1/2 left-1/2 h-[74%] -translate-x-1/2 -translate-y-1/2"
          style={{ aspectRatio: `${MARK_W} / ${MARK_H}` }}
        >
          {markBars.map((b, n) => (
            <span
              key={n}
              className="gate-bar absolute bg-sand"
              style={{ left: pct(b.x, MARK_W), width: pct(b.w, MARK_W), top: pct(b.y, MARK_H), height: pct(46, MARK_H) }}
            />
          ))}
        </div>

        {/* Full-bleed photograph */}
        <div className="hero-photo absolute -inset-px z-10">
          {heroImages.map((img, n) => (
            <Image
              key={n}
              src={img.src}
              alt={img.alt}
              fill
              sizes="100vw"
              placeholder="blur"
              preload={n === 0}
              loading={n === 0 ? "eager" : "lazy"}
              className="hero-slide object-cover brightness-[0.44]"
              style={{ opacity: n === 0 ? 1 : 0, zIndex: n === 0 ? 2 : 1 }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-20 mt-auto grid gap-10 p-[var(--pad)] pb-[clamp(24px,5vh,56px)] lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="t-xl max-w-[19ch]" style={{ fontSize: "clamp(2.25rem, 6vw, 6.75rem)" }}>
              <span className="hero-line block">Healthy lifestyle,</span>{" "}
              <span className="hero-line block">for the community</span>
            </h1>
            <p data-hero-in className="t-m mt-5 max-w-[32ch]">
              Private yoga, home physiotherapy and aquatic fitness in Seminyak.
            </p>
            <div data-hero-in className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#book" className="btn btn-light">
                Plan your session <span className="arrow" aria-hidden>→</span>
              </a>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="link t-m">
                WhatsApp us
              </a>
            </div>
          </div>

          <ul data-hero-in className="hidden gap-[6px] sm:grid lg:col-span-4">
            {practices.map((p) => (
              <li key={p.label}>
                <a
                  href="#services"
                  data-practice={p.practice}
                  className="group t-s flex items-center justify-between gap-4 bg-sand px-5 py-4 text-ink transition-colors duration-300 hover:bg-white"
                >
                  {p.label}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-hero-in className="t-xs relative z-20 hidden min-h-12 items-center justify-between gap-4 bg-olive-deep px-[var(--pad)] sm:flex">
          <span>Private sessions by appointment</span>
          <a href="#contact" className="link">
            Find us in Seminyak
          </a>
        </div>
      </div>
    </section>
  );
}
