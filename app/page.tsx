import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Process } from "@/components/Process";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <div className="frame" id="top">
        <Hero />
        <Work />
        <Process />
        <Services />
        <Faq />
        <Contact />
        <Footer />
      </div>
      <RevealOnScroll />
    </>
  );
}
