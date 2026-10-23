import Image from "next/image";
import { footerImage, nav } from "@/lib/content";
import wordline from "@/public/images/wordline-sand.png";

/** A slim photo band that shares the last frame with the contact screen. */
export default function Footer() {
  return (
    <footer className="site-footer px-[var(--gutter)] pb-[var(--gutter)]">
      <div className="relative flex h-full min-h-[240px] flex-col justify-between gap-6 overflow-hidden px-[var(--pad)] py-[clamp(18px,3vh,32px)] text-sand lg:min-h-0">
        <Image
          src={footerImage.src}
          alt={footerImage.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[50%_40%] brightness-[0.5]"
        />
        <div className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <nav aria-label="Footer" className="hidden sm:block">
            <ul className="t-s flex flex-wrap gap-x-7 gap-y-2">
              {nav.map((n) => (
                <li key={n.label}>
                  <a href={n.href} className="link">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#top" className="link t-s">
            Back to top ↑
          </a>
        </div>

        <div className="relative flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <Image
            src={wordline}
            alt="Shanti Wellness"
            sizes="70vw"
            className="h-auto max-h-[clamp(34px,8vh,96px)] w-auto max-w-full"
          />
          <p className="t-xs">© 2026 Shanti Wellness Seminyak. Bali, Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
