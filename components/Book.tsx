"use client";

import { useId, useMemo, useState } from "react";
import { links } from "@/lib/content";
import Mark from "./Mark";
import Image from "next/image";
import yogaOutdoor from "@/public/images/yoga-outdoor-1.jpg";

type Practice = "yoga" | "physio" | "aquatic";

const practices: { id: Practice; label: string; phrase: string }[] = [
  { id: "yoga", label: "Private yoga", phrase: "a private yoga class" },
  { id: "physio", label: "Physiotherapy", phrase: "a one-hour home physiotherapy session" },
  { id: "aquatic", label: "Aquatic fitness", phrase: "an aquatic fitness class" },
];

const places: Record<Practice, { label: string; phrase: string }[]> = {
  yoga: [
    { label: "Your Seminyak studio", phrase: "at your Seminyak studio" },
    { label: "My villa or home", phrase: "at my villa or home" },
  ],
  physio: [{ label: "My villa or home", phrase: "at my villa or home" }],
  aquatic: [
    { label: "At your place", phrase: "at your place" },
    { label: "My villa pool", phrase: "at my villa pool" },
  ],
};

// Same figures as the Pricing section, so the message quotes the right price
const prices: Record<Practice, string[]> = {
  yoga: ["IDR 150,000 per person", "IDR 400,000 per session for up to 2 people"],
  physio: ["IDR 550,000 per session"],
  aquatic: ["IDR 250,000 per person", "IDR 600,000 per session for up to 2 people"],
};

const today = () => new Date().toLocaleDateString("en-CA");

const people = [
  { label: "Just me", phrase: "me" },
  { label: "Two of us", phrase: "two of us" },
  { label: "A small group", phrase: "a small group" },
];

const times = ["Morning", "Afternoon", "Evening"];

const direct: Record<Practice, { label: string; href: string }> = {
  yoga: { label: "Prefer a form? Use the yoga booking form", href: links.yoga },
  physio: { label: "Prefer a calendar? Pick a time on Calendly", href: links.physio },
  aquatic: { label: "Prefer email? Write to us", href: links.mailto },
};

function Choice<T extends string | number>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const name = useId();
  return (
    <fieldset className="grid gap-3">
      <legend className="t-s mb-2.5 text-muted">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={String(o.value)} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              className="peer sr-only"
              checked={o.value === value}
              onChange={() => onChange(o.value)}
            />
            <span className="t-s flex min-h-[clamp(38px,5.6vh,46px)] items-center bg-sand px-4 transition-colors duration-300 peer-checked:bg-ink peer-checked:text-sand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-earth hover:bg-white peer-checked:hover:bg-ink active:scale-[0.97]">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Book() {
  const [practice, setPractice] = useState<Practice>("yoga");
  const [place, setPlace] = useState(0);
  const [who, setWho] = useState(0);
  const [time, setTime] = useState(0);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");

  const placeOptions = places[practice];
  const safePlace = Math.min(place, placeOptions.length - 1);

  const message = useMemo(() => {
    const p = practices.find((x) => x.id === practice)!;
    const when = date
      ? ` on ${new Date(`${date}T12:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}`
      : "";
    const intro = name.trim() ? `Hello Shanti Wellness, this is ${name.trim()}.` : "Hello Shanti Wellness.";
    return `${intro} I'd like to book ${p.phrase} for ${people[who].phrase}, ${placeOptions[safePlace].phrase}${when}, in the ${times[time].toLowerCase()} if possible. I see it's ${prices[practice][safePlace]}. Is that time available?`;
  }, [practice, safePlace, who, time, date, name, placeOptions]);

  const waHref = `${links.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section id="book" data-screen aria-labelledby="book-title" className="screen">
      <div className="grid gap-[var(--gutter)] lg:grid-cols-12">
      <div className="relative hidden overflow-hidden lg:col-span-3 lg:block">
        <Image
          src={yogaOutdoor}
          alt="A Shanti group class in a low lunge with hands in prayer"
          fill
          sizes="25vw"
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <div data-reveal-group className="flex min-h-0 flex-col gap-[clamp(20px,4.5vh,44px)] bg-sand-2 p-[clamp(20px,2.6vw,48px)] py-[clamp(24px,4.5vh,52px)] lg:col-span-5">
        <div>
          <h2 id="book-title" data-reveal className="t-l">
            Plan your session
          </h2>
          <p data-reveal className="t-s mt-3 max-w-[40ch]">
            Choose what suits you. We write the message, you send it.
          </p>
        </div>
        <div data-reveal className="grid gap-y-[clamp(14px,2.4vh,24px)]">
          <Choice
            legend="Practice"
            options={practices.map((p) => ({ value: p.id, label: p.label }))}
            value={practice}
            onChange={(v) => {
              setPractice(v);
              setPlace(0);
            }}
          />
          {placeOptions.length > 1 ? (
            <Choice
              legend="Where"
              options={placeOptions.map((p, i) => ({ value: i, label: p.label }))}
              value={safePlace}
              onChange={setPlace}
            />
          ) : (
            <p className="t-s">
              <span className="text-muted">Where: </span>
              {placeOptions[0].label}
            </p>
          )}
          <Choice legend="Who" options={people.map((p, i) => ({ value: i, label: p.label }))} value={who} onChange={setWho} />
          <Choice legend="Time of day" options={times.map((t, i) => ({ value: i, label: t }))} value={time} onChange={setTime} />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="t-s text-muted">Preferred date</span>
              <input
                type="date"
                value={date}
                ref={(el) => {
                  if (el) el.min = today();
                }}
                onChange={(e) => setDate(e.target.value && e.target.value < today() ? today() : e.target.value)}
                className="t-s min-h-[clamp(40px,5.8vh,48px)] w-full bg-sand px-4 text-ink outline-none focus-visible:outline-2 focus-visible:outline-earth"
              />
            </label>
            <label className="grid gap-2">
              <span className="t-s text-muted">Your name</span>
              <input
                type="text"
                value={name}
                autoComplete="given-name"
                placeholder="Optional"
                onChange={(e) => setName(e.target.value)}
                className="t-s min-h-[clamp(40px,5.8vh,48px)] w-full bg-sand px-4 text-ink placeholder:text-muted outline-none focus-visible:outline-2 focus-visible:outline-earth"
              />
            </label>
          </div>
        </div>
      </div>

      <div data-reveal-group className="flex min-h-0 flex-col justify-between gap-8 bg-earth p-[clamp(20px,2.6vw,48px)] py-[clamp(24px,4.5vh,52px)] text-sand lg:col-span-4">
        <div>
          <div data-reveal>
            <Mark color="var(--sand)" className="h-[clamp(72px,12vh,150px)] w-auto" />
          </div>
          <p data-reveal className="t-s mt-[clamp(20px,4vh,40px)] opacity-85">
            Your message
          </p>
          <p data-reveal aria-live="polite" className="t-m mt-4 max-w-[30ch]">
            “{message}”
          </p>
        </div>
        <div data-reveal className="grid gap-5">
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-light w-full">
            Send on WhatsApp <span className="arrow" aria-hidden>→</span>
          </a>
          <a
            href={direct[practice].href}
            target="_blank"
            rel="noopener noreferrer"
            className="link t-s self-start"
          >
            {direct[practice].label} ↗
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}
