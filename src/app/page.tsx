import { Preloader } from "@/components/preloader";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TechMarquee, Stats } from "@/components/stats";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ScrollTop } from "@/components/scroll-top";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main id="main">
        <Hero />
        <TechMarquee />
        <Stats />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
