import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Tools from "@/components/Tools";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Projects />
      <Tools />
      <Services />
      <About />
      <Contact />
    </main>
  );
}
