import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Team from "@/components/Team";
import Gallery from "@/components/Gallery";
import Book from "@/components/Book";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-[var(--header)]">
        <Hero />
        <Services />
        <Pricing />
        <Team />
        <Gallery />
        <Book />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
