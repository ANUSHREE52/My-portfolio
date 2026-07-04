import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Flagship from "@/components/Flagship";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <About />
      <Experience />
      <Flagship />
      <Projects />
      <Skills />
      <Achievements />
      <ContactFooter />
    </main>
  );
}
