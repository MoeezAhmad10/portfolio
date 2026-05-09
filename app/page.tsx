import { About } from "../components/portfolio/About";
import { Contact } from "../components/portfolio/Contact";
import { Education } from "../components/portfolio/Education";
import { Experience } from "../components/portfolio/Experience";
import { Footer } from "../components/portfolio/Footer";
import { Hero } from "../components/portfolio/Hero";
import { Navbar } from "../components/portfolio/Navbar";
import { Projects } from "../components/portfolio/Project";
import { Skills } from "../components/portfolio/Skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}
