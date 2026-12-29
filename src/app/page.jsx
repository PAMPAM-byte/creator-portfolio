import About from "@/components/About";
import Contact from "@/components/Contact";
import Creator from "@/components/Creator";
import FeaturedWork from "@/components/FeaturedWork";
import Hero from "@/components/Hero";
import LongFormSeries from "@/components/LongFormSeries";
import OnCamera from "@/components/OnCamera";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <About />
      <LongFormSeries />
      <OnCamera />
      <FeaturedWork />
      <Services />
      <Skills />
      <Process />
      <Testimonials />
      <Creator />
      <Contact />
    </main>
  );
}
