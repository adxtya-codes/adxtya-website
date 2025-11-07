"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import StartScreen from "@/components/StartScreen";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleStart = () => {
    setLoading(true);
    setTimeout(() => {
      router.push('/levels');
    }, 1500);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main 
        className="relative min-h-screen bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <StartScreen onStart={handleStart} loading={loading} />
      </motion.main>
    </AnimatePresence>
  );
}
