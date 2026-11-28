import { ScrollTop } from "@/components/ui/ScrollTop";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { SectionRail } from "@/components/layout/SectionRail";
import { SiteBackground } from "@/components/layout/SiteBackground";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { ExpertiseStrip } from "@/components/sections/ExpertiseStrip";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Workflow } from "@/components/sections/Workflow";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-plum px-5 py-3 text-sm font-semibold text-cream transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      {/* Fixed UI stays outside the smooth-scroll wrapper. */}
      <SiteBackground />
      <Preloader />
      <Navbar />
      <SectionRail />
      <ScrollTop />
      <SmoothScroll>
        <main id="main" tabIndex={-1} className="outline-none">
          {/* Story order: who she is → what she does → proof → how → credentials → contact. */}
          <Hero />
          <ExpertiseStrip />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Workflow />
          <Education />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
