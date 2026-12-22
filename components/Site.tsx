"use client";

import { useCallback, useState } from "react";
import BootSequence from "./BootSequence";
import GithubProvider from "./GithubProvider";
import Navbar from "./Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Leadership from "./sections/Leadership";
import Education from "./sections/Education";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import RecruiterStrip from "./sections/RecruiterStrip";
import Terminal from "./Terminal";

export default function Site() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <GithubProvider>
      <BootSequence onDone={onDone} />
      <div className="scanlines pointer-events-none fixed inset-0 z-40 opacity-30" />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <RecruiterStrip />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Leadership />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Terminal />
    </GithubProvider>
  );
}
