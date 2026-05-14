import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Clients from "@/components/Clients";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative">
      <Hero />
      <Manifesto />
      <Services />
      <Process />
      <Portfolio />
      <Clients />
      <CTA />
      <Footer />
    </main>
  );
}
