import type { Metadata, Viewport } from "next";
import { Marcellus } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-marcellus",
});

// Real domain at deploy time: set NEXT_PUBLIC_SITE_URL, else Vercel's production domain
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "Shanti Wellness Seminyak | Private Yoga, Physiotherapy & Aquatic Fitness in Bali",
  description:
    "Private yoga at our Seminyak studio or your villa, home-service physiotherapy and low-impact aquatic fitness in Bali.",
  openGraph: {
    title: "Shanti Wellness Seminyak",
    description:
      "Private yoga, home-service physiotherapy and aquatic fitness in Seminyak, Bali.",
    images: ["/images/hero-studio.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#87805e",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={marcellus.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
