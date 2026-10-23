import { Fragment } from "react";
import Image from "next/image";
import { team } from "@/lib/content";

const facts = [
  { value: "8", label: "Nearly eight years of physiotherapy" },
  { value: "2021", label: "Yoga Health degree, Denpasar" },
  { value: "3", label: "Practices to choose from" },
];

export default function Team() {
  return (
    <section id="team" data-screen aria-labelledby="team-title" className="screen">
      <div data-clip-group className="grid gap-[var(--gutter)] lg:grid-cols-[1fr_1fr_1fr]">
        <div data-reveal-group className="flex flex-col justify-between gap-[clamp(20px,4vh,40px)] bg-olive-deep p-[clamp(20px,2.6vw,48px)] py-[clamp(28px,5vh,64px)] text-sand">
          <h2 id="team-title" data-reveal className="t-l">
            Start your journey with us
          </h2>
          <dl data-reveal className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-[clamp(8px,2.2vh,22px)]">
            {facts.map((f) => (
              <Fragment key={f.label}>
                <dt className="t-xl text-right leading-none">{f.value}</dt>
                <dd className="t-s leading-snug">{f.label}</dd>
              </Fragment>
            ))}
          </dl>
          <div className="grid gap-4">
            <p data-reveal className="t-s max-w-[30ch]">
              Qualified instructors and physiotherapists beside you, every session.
            </p>
            <a data-reveal href="#book" className="btn btn-light self-start">
              Plan your session <span className="arrow" aria-hidden>→</span>
            </a>
          </div>
        </div>

        {team.map((m) => (
          <article key={m.name} data-reveal-group className="flex min-h-0 flex-col bg-sand-2">
            <div data-clip className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[4/5] lg:aspect-auto lg:min-h-0 lg:flex-1">
              <Image
                src={m.image}
                alt={m.alt}
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.04]"
                style={{ objectPosition: m.position }}
              />
            </div>
            <div className="grid gap-2 p-[clamp(20px,2.4vw,40px)]">
              <h3 data-reveal className="t-l">
                {m.name}
              </h3>
              <p data-reveal className="t-s text-muted">
                {m.role}
              </p>
              <p data-reveal className="t-s max-w-[44ch]">
                {m.line}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
