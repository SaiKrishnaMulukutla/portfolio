import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { MetricsStrip } from "@/components/metrics-strip";
import { Architecture } from "@/components/architecture";
import { Work } from "@/components/work";
import { Experience } from "@/components/experience";
import { Demo } from "@/components/demo";
import { About, Contact, Footer } from "@/components/contact";
import { CommandPalette } from "@/components/command-palette";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="mx-auto max-w-5xl px-6 pb-8">
          <MetricsStrip />
        </div>
        <About />
        <Architecture />
        <Work />
        <Experience />
        <Demo />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
    </>
  );
}
