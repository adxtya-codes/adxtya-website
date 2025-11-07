"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import MainContent from "@/components/MainContent";
import VisualEffects from "@/components/VisualEffects";
import ParticleBackground from "@/components/ParticleBackground";
import SoundManager from "@/components/SoundManager";

export default function LevelsPage() {
  useEffect(() => {
    // Force scroll to top on page load
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Multiple checks to ensure it stays at top
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 50);
    
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 200);
  }, []);

  return (
    <motion.main 
      className="relative min-h-screen bg-dark-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <VisualEffects />
      <ParticleBackground />
      <SoundManager enabled={true} />
      <MainContent />
    </motion.main>
  );
}
