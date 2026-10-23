"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { services } from "@/lib/content";

export default function Services() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-practice]");
      if (a) setActive(Number(a.dataset.practice));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <section id="services" data-screen aria-labelledby="services-title" className="screen">
      <div className="grid gap-[var(--gutter)] lg:grid-cols-[1fr_1.05fr]">
        {/* Stage: the photo follows the open practice */}
        <div className="relative h-[46svh] min-h-[300px] overflow-hidden bg-ink lg:h-auto">
          {services.map((s, i) => (
            <Image
              key={s.id}
              src={s.image}
              alt={i === active ? s.alt : ""}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover transition-[opacity,scale] duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)]"
              style={{
                objectPosition: s.position ?? "50% 50%",
                opacity: i === active ? 1 : 0,
                scale: i === active ? "1" : "1.06",
              }}
            />
          ))}
        </div>

        {/* Reading side */}
        <div data-reveal-group className="flex min-h-0 flex-col justify-center bg-sand-2 p-[var(--pad)] py-[clamp(28px,5vh,64px)]">
          <h2 id="services-title" data-reveal className="t-l max-w-[18ch]">
            Improve your quality of life
          </h2>
          <p data-reveal className="t-m mt-3">
            Start small, stay consistent.
          </p>

          <ul data-reveal className="mt-[clamp(20px,4.5vh,48px)] grid gap-[var(--gutter)]">
            {services.map((s, i) => {
              const open = i === active;
              return (
                <li key={s.id} className={`transition-colors duration-500 ${open ? "bg-olive-deep text-sand" : "bg-sand"}`}>
                  <h3 className="t-m">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`${s.id}-panel`}
                      onClick={() => setActive(i)}
                      className="flex w-full items-center justify-between gap-4 px-4 py-[clamp(10px,1.6vh,18px)] text-left sm:px-6"
                    >
                      {s.title}
                      <span aria-hidden className={`transition-transform duration-500 ${open ? "rotate-90" : ""}`}>
                        →
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${s.id}-panel`}
                    className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                    style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                  >
                    <div
                      className={`overflow-hidden transition-[visibility] duration-500 ${open ? "visible" : "invisible"}`}
                      inert={!open}
                    >
                      <div className="grid gap-[clamp(12px,2vh,20px)] px-4 pb-[clamp(20px,3.4vh,32px)] sm:px-6">
                        <p className="t-s max-w-[52ch]">{s.text}</p>
                        <dl className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                          {s.facts.map((f) => (
                            <div key={f.term}>
                              <dt className="t-xs text-sand/80">{f.term}</dt>
                              <dd className="t-s mt-0.5 leading-snug">{f.value}</dd>
                            </div>
                          ))}
                        </dl>
                        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                          <a href={s.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                            {s.cta.label} <span className="arrow" aria-hidden>→</span>
                          </a>
                          <a href="#pricing" className="link t-s">
                            See prices
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
