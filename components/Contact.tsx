import { links } from "@/lib/content";

const [user, domain] = links.email.split("@");

const actions = [
  { label: "Chat on WhatsApp", href: links.whatsapp, external: true },
  { label: "Call us", href: links.tel, external: false },
  { label: "Message on Instagram", href: links.instagram, external: true },
];

export default function Contact() {
  const details = [
    { term: "WhatsApp & phone", value: links.phone, href: links.whatsapp, external: true },
    { term: "Studio", value: links.addressShort, href: links.maps, external: true },
    { term: "Instagram", value: links.instagramHandle, href: links.instagram, external: true },
    { term: "Pricing", value: "See our prices", href: "#pricing", external: false },
  ];

  return (
    <section id="contact" data-screen aria-labelledby="contact-title" className="screen screen-last">
      <div className="grid gap-[var(--gutter)] lg:grid-cols-12">
      <div data-reveal-group className="flex flex-col justify-between gap-[clamp(20px,3.5vh,48px)] bg-olive-deep p-[var(--pad)] py-[clamp(22px,4vh,56px)] text-sand lg:col-span-7">
        <div className="grid gap-[clamp(14px,2.6vh,24px)]">
          <h2 id="contact-title" data-reveal className="t-m max-w-[26ch]">
            Questions, prices or a first session? Write to us.
          </h2>
          <div data-reveal className="flex flex-wrap gap-[6px]">
            {actions.map((a, i) => (
              <a
                key={a.label}
                href={a.href}
                {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`btn min-h-[clamp(40px,6vh,52px)] ${i === 0 ? "btn-light" : "bg-ink/30 hover:bg-ink/50"}`}
              >
                {a.label} <span className="arrow" aria-hidden>→</span>
              </a>
            ))}
          </div>
          <p data-reveal className="t-s text-sand/80">Private sessions by appointment, at our studio or your villa.</p>
        </div>

        <div className="grid gap-[clamp(14px,3vh,40px)]">
        <a
          data-reveal
          href={links.mailto}
          className="t-l block break-words transition-colors duration-500 hover:text-olive"
          aria-label={`Email ${links.email}`}
        >
          {user}@
          <br />
          {domain}
        </a>

        <dl data-reveal className="grid gap-x-8 gap-y-[clamp(10px,2.4vh,24px)] sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.term}>
              <dt className="t-xs text-sand/75">{d.term}</dt>
              <dd className="t-s mt-1">
                <a
                  href={d.href}
                  className="link"
                  {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {d.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
        </div>
      </div>

      <div className="relative min-h-[50svh] overflow-hidden bg-sand-2 lg:col-span-5 lg:min-h-0">
        {/* Shown until the map loads (and if it never does) */}
        <a
          href={links.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="t-s absolute inset-0 grid place-content-center gap-2 p-6 text-center"
        >
          <span>{links.address}</span>
          <span className="link text-earth">Open in Google Maps ↗</span>
        </a>
        <iframe
          title="Map to Shanti Wellness, Jl. Drupadi No.10, Seminyak"
          src={links.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.55)_sepia(0.25)_contrast(0.95)]"
        />
      </div>
      </div>
    </section>
  );
}
