"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

interface StartScreenProps {
  onStart: () => void;
  loading: boolean;
}

export default function StartScreen({ onStart, loading }: StartScreenProps) {
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowPrompt((prev) => !prev);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !loading) {
        onStart();
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [onStart, loading]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black overflow-hidden">
      {/* Space background with stars */}
      <div className="absolute inset-0 bg-black">
        {/* Static stars - minimal */}
        {[...Array(50)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-px h-px bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
        
        {/* Minimal slow shooting stars */}
        {[...Array(4)].map((_, i) => {
          const duration = Math.random() * 3 + 5;
          const delay = i * 6 + Math.random() * 4;
          return (
            <motion.div
              key={`shooting-${i}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-white to-transparent"
              style={{
                width: Math.random() * 80 + 40,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 80}%`,
                opacity: 0.6,
              }}
              animate={{
                x: [-150, 1200],
                y: [0, 600],
                opacity: [0, 0.6, 0.6, 0],
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                repeatDelay: 15,
                ease: "linear",
              }}
            />
          );
        })}
      </div>
      
      <div className="text-center z-10 px-4 relative w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative mb-12"
        >
          <motion.div
            className="absolute inset-0 blur-[100px] opacity-60"
            animate={{
              background: [
                "radial-gradient(circle, #9D00FF 0%, transparent 70%)",
                "radial-gradient(circle, #FFFFFF 0%, transparent 70%)",
                "radial-gradient(circle, #C77DFF 0%, transparent 70%)",
                "radial-gradient(circle, #9D00FF 0%, transparent 70%)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <div className="flex items-center justify-center gap-0 mb-8 flex-wrap">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative"
            >
              <Image
                src="/me.png"
                alt="Aditya"
                width={400}
                height={400}
                className="object-contain w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96"
                priority
              />
            </motion.div>
            
            <div>
              <motion.h1 
                className="pixel-font text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-tight relative font-black tracking-wider"
                style={{
                  color: "#FFFFFF",
                  textShadow: "0 0 3px #FFFFFF, 0 0 8px #9D00FF",
                  WebkitTextStroke: "2px #000000",
                  paintOrder: "stroke fill",
                }}
                animate={{
                  textShadow: [
                    "0 0 3px #FFFFFF, 0 0 8px #9D00FF",
                    "0 0 4px #FFFFFF, 0 0 10px #FF00FF",
                    "0 0 3px #FFFFFF, 0 0 9px #FF1493",
                    "0 0 4px #FFFFFF, 0 0 10px #FF0080",
                    "0 0 3px #FFFFFF, 0 0 8px #9D00FF",
                  ],
                  scale: [1, 1.02, 1.01, 1],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                ADITYA
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="pixel-font text-sm sm:text-base md:text-xl lg:text-2xl mt-4 font-bold"
              >
                <motion.span
                  className="inline-block bg-gradient-to-r from-orange-500 via-red-500 via-pink-500 via-magenta-500 to-orange-500 bg-clip-text text-transparent"
                  style={{ backgroundSize: "200% auto" }}
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  // FULL STACK DEVELOPER
                </motion.span>
              </motion.p>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pixel-font text-base sm:text-lg md:text-xl text-purple-400 mt-12"
          >
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                <span>LOADING PROFILE</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  ...
                </motion.span>
              </div>
              {/* Loading bar */}
              <div className="w-64 h-2 border-2 border-purple-400 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-purple-400"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.5, ease: "linear" }}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="mt-12"
            onClick={onStart}
          >
            <motion.div
              className="pixel-font text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold px-12 py-6 sm:px-16 sm:py-8 cursor-pointer"
              style={{
                color: "#FFD700",
                textShadow: "4px 4px 0px #000000, -2px -2px 0px #8B6914",
                letterSpacing: "0.1em",
              }}
              animate={{
                opacity: [1, 0.4, 1],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ 
                scale: 1.05,
                textShadow: "6px 6px 0px #000000, -2px -2px 0px #8B6914, 0 0 20px #FFD700",
              }}
              whileTap={{ scale: 0.98 }}
            >
              PRESS ENTER TO START
            </motion.div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16 flex justify-center gap-4"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-neon-pink"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </motion.div>
      </div>

    </div>
  );
}
