import yogaStudio from "@/public/images/yoga-studio.jpg";
import yogaClass from "@/public/images/yoga-class.jpg";
import yogaHall from "@/public/images/yoga-hall.jpg";
import yogaOutdoor1 from "@/public/images/yoga-outdoor-1.jpg";
import yogaOutdoor2 from "@/public/images/yoga-outdoor-2.jpg";
import physioTherapy from "@/public/images/physio-therapy.jpg";
import physioIstya from "@/public/images/physio-istya.jpg";
import aquatic1 from "@/public/images/aquatic-1.jpg";
import aquatic2 from "@/public/images/aquatic-2.jpg";
import aquatic3 from "@/public/images/aquatic-3.jpg";
import teamKetut from "@/public/images/team-ketut.jpg";
import heroStudio from "@/public/images/hero-studio.jpg";
import heroPool from "@/public/images/hero-pool.jpg";
import footerPool from "@/public/images/footer-pool.jpg";
import type { StaticImageData } from "next/image";

export const links = {
  yoga: "https://forms.gle/o9xhx8sxtn9Af5E99",
  physio: "https://calendly.com/shantiwellnessbali/physio1hr",
  whatsapp: "https://wa.me/6281138314890",
  whatsappNumber: "6281138314890",
  email: "theshantiwellbeing@gmail.com",
  mailto: "mailto:theshantiwellbeing@gmail.com?subject=Inquiry%20from%20Website%20Visit",
  instagram: "https://www.instagram.com/wellnessbyshanti/",
  instagramHandle: "@wellnessbyshanti",
  phone: "+62 811-3831-4890",
  tel: "tel:+6281138314890",
  address: "Jl. Drupadi No.10, Seminyak, Kec. Kuta Utara, Kab. Badung, Bali 80361",
  addressShort: "Jl. Drupadi No.10, Seminyak",
  maps: "https://www.google.com/maps/search/?api=1&query=Jl.+Drupadi+No.10+Seminyak+Bali+80361",
  mapsEmbed:
    "https://www.google.com/maps?q=Jl.+Drupadi+No.10,+Seminyak,+Kuta+Utara,+Badung,+Bali+80361&output=embed",
};

export const nav: { label: string; href: string; external?: boolean }[] = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Team", href: "#team" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export type Price = {
  id: string;
  name: string;
  rows: { label: string; price: string; unit: string; note: string }[];
  cta: { label: string; href: string };
  image: StaticImageData;
  alt: string;
  position?: string;
};

export const pricing: Price[] = [
  {
    id: "yoga",
    name: "Yoga class",
    rows: [
      { label: "At our studio", price: "IDR 150,000", unit: "per person", note: "Private class tailored to your needs" },
      {
        label: "Home visit",
        price: "IDR 400,000",
        unit: "per session, up to 2 people",
        note: "+ IDR 150,000 for each extra person",
      },
    ],
    cta: { label: "Book yoga", href: links.yoga },
    image: yogaOutdoor2,
    alt: "Students in a lunge on lime mats beside the pool",
    position: "50% 60%",
  },
  {
    id: "aquatic",
    name: "Aquatic class",
    rows: [
      { label: "At our place", price: "IDR 250,000", unit: "per person", note: "Private class tailored to your needs" },
      {
        label: "Home visit",
        price: "IDR 600,000",
        unit: "per session, up to 2 people",
        note: "+ IDR 150,000 for each extra person",
      },
    ],
    cta: { label: "Book aquatic fitness", href: links.whatsapp },
    image: aquatic3,
    alt: "Students stretching at the pool edge",
  },
  {
    id: "physio",
    name: "Physiotherapy",
    rows: [
      { label: "Home visit", price: "IDR 550,000", unit: "per one-hour session", note: "Transport around Seminyak included" },
      { label: "Includes", price: "Treatment plan", unit: "personalised to your needs", note: "At your home or villa" },
    ],
    cta: { label: "Book physiotherapy", href: links.physio },
    image: physioIstya,
    alt: "Physiotherapist treating a client at home",
    position: "25% 50%",
  },
];

export const heroImages: { src: StaticImageData; alt: string }[] = [
  { src: heroStudio, alt: "Private yoga in Shanti's thatched timber studio in Seminyak" },
  { src: heroPool, alt: "Aquatic fitness class with pool noodles in a villa pool" },
];

export type Service = {
  id: string;
  title: string;
  text: string;
  facts: { term: string; value: string }[];
  cta: { label: string; href: string };
  image: StaticImageData;
  alt: string;
  position?: string;
};

export const services: Service[] = [
  {
    id: "yoga",
    title: "Private yoga",
    text: "Learn yoga, your way. A caring instructor makes it easy to start and keeps you moving forward, at our studio or your place.",
    facts: [
      { term: "Where", value: "Our studio or your villa" },
      { term: "For", value: "Beginners and growing practices" },
      { term: "Format", value: "Private classes" },
    ],
    cta: { label: "Book yoga", href: links.yoga },
    image: yogaStudio,
    alt: "Two students in seated meditation on green mats in the studio",
  },
  {
    id: "physiotherapy",
    title: "Home physiotherapy",
    text: "Expert physiotherapy with a treatment plan built around you. It targets pain more effectively than massage, for faster, lasting relief.",
    facts: [
      { term: "Where", value: "Your home or villa" },
      { term: "Session", value: "One hour" },
      { term: "Care", value: "Sports, musculoskeletal, neuro" },
    ],
    cta: { label: "Book physiotherapy", href: links.physio },
    image: physioTherapy,
    alt: "Physiotherapist placing an electrotherapy pad on a client's arm",
    position: "55% 50%",
  },
  {
    id: "aquatic",
    title: "Aquatic fitness",
    text: "Burn calories in the water. Its buoyancy takes stress off your joints and lowers injury risk, so every fitness level can train safely.",
    facts: [
      { term: "Impact", value: "Low, easy on the joints" },
      { term: "For", value: "All fitness levels" },
      { term: "Classes", value: "Private and small groups" },
    ],
    cta: { label: "Book aquatic fitness", href: links.whatsapp },
    image: aquatic1,
    alt: "Instructor leading an aquatic fitness class in a tropical villa pool",
  },
];

export const team = [
  {
    name: "Ketut Rediyasa",
    role: "Yoga and aquatic fitness instructor",
    line: "Bachelor of Yoga Health, State Hindu University I Gusti Bagus Sugriwa Denpasar, 2021.",
    image: teamKetut,
    alt: "Ketut Rediyasa meditating cross-legged in a tropical garden",
    position: "50% 35%",
  },
  {
    name: "Istya Maghfirah",
    role: "Physiotherapist, S.Ft., FTR",
    line: "Nearly eight years in sports, paediatric, musculoskeletal, neurological and geriatric care.",
    image: physioIstya,
    alt: "Istya Maghfirah treating a client's leg on a therapy table",
    position: "12% 18%",
  },
];

export const gallery: { src: StaticImageData; alt: string; area: string }[] = [
  { src: yogaOutdoor1, alt: "Group in a low lunge with hands in prayer on the outdoor deck", area: "a" },
  { src: yogaClass, alt: "Class in downward dog on lime mats in the timber studio", area: "b" },
  { src: aquatic2, alt: "Aquatic fitness class holding pool noodles overhead", area: "c" },
  { src: yogaHall, alt: "Two students stretching under the thatched studio roof", area: "d" },
  { src: yogaOutdoor2, alt: "Students reaching skyward in a lunge beside the pool", area: "e" },
  { src: aquatic3, alt: "Students stretching at the pool edge during aquatic class", area: "f" },
];

export const footerImage = { src: footerPool, alt: "" };
