"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import Dashboard from "./Dashboard";
import TechStack from "./TechStack";
import Projects from "./Projects";
import ContactTerminal from "./ContactTerminal";

export default function MainContent() {
  useEffect(() => {
    // Force scroll to top when component mounts - aggressive
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.8,
      touchMultiplier: 2.2,
      infinite: false,
      syncTouch: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative">
      <Dashboard />
      <TechStack />
      <Projects />
      <ContactTerminal />
    </div>
  );
}
