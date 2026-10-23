import Image from "next/image";
import { pricing } from "@/lib/content";

const tones = ["bg-sand-2 text-ink", "bg-olive-deep text-sand", "bg-sand-2 text-ink"];

export default function Pricing() {
  return (
    <section id="pricing" data-screen aria-labelledby="pricing-title" className="screen">
      <div className="flex flex-col gap-[var(--gutter)]">
        <div
          data-reveal-group
          className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 px-[var(--pad)] pt-[clamp(16px,3vh,36px)] pb-[clamp(4px,1vh,12px)]"
        >
          <h2 id="pricing-title" data-reveal className="t-xl">
            Pricing
          </h2>
          <p data-reveal className="t-s max-w-[46ch] lg:text-right">
            Every class is private and shaped around you. Home visits include transport around Seminyak.
          </p>
        </div>

        <div data-clip-group className="grid min-h-0 flex-1 gap-[var(--gutter)] md:grid-cols-3">
          {pricing.map((p, i) => (
            <article key={p.id} data-reveal-group className={`flex min-h-0 flex-col ${tones[i]}`}>
              <div data-clip className="relative h-[22svh] min-h-[140px] shrink-0 overflow-hidden lg:h-[min(32%,20vh)] lg:min-h-[96px]">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: p.position ?? "50% 50%" }}
                />
              </div>
              <div className="flex flex-1 flex-col gap-[clamp(12px,2.2vh,22px)] p-[clamp(20px,2.4vw,40px)] py-[clamp(18px,3vh,36px)]">
                <h3 data-reveal className="t-l">
                  {p.name}
                </h3>
                <dl data-reveal className="grid gap-4">
                  {p.rows.map((r) => (
                    <div key={r.label}>
                      <dt className={`t-xs ${i === 1 ? "text-sand/80" : "text-muted"}`}>{r.label}</dt>
                      <dd className="mt-1">
                        <span className="t-m block">{r.price}</span>
                        <span className="t-s block">{r.unit}</span>
                        <span className={`t-xs block ${i === 1 ? "text-sand/80" : "text-muted"}`}>{r.note}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <a
                  data-reveal
                  href={p.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn mt-auto self-start ${i === 1 ? "btn-light" : ""}`}
                >
                  {p.cta.label} <span className="arrow" aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
