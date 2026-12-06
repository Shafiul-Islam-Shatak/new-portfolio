import "./assets/css/index.css";
import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Themes from "./sections/Themes";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Cursor from "./sections/Cursor";
import useScrollAnimations from "./lib/useScrollAnimations";

// Single-page portfolio. All text and links are in src/data/portfolio.js.
export default function App() {
  useScrollAnimations();

  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Themes />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
