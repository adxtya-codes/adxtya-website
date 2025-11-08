"use client";

import { motion } from "framer-motion";

export default function PixelNightSky() {
  // Generate random stars
  const stars = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 3,
  }));

  // Cloud configurations - scattered across entire screen (left, center, right)
  const clouds = [
    { id: 1, startX: -20, y: 10, width: 180, speed: 80 },  // Left side
    { id: 2, startX: 30, y: 25, width: 120, speed: 70 },   // Center-right
    { id: 3, startX: -25, y: 40, width: 150, speed: 85 },  // Left side
    { id: 4, startX: 50, y: 55, width: 100, speed: 65 },   // Right side
    { id: 5, startX: 10, y: 70, width: 140, speed: 75 },   // Center
    { id: 6, startX: -30, y: 85, width: 160, speed: 90 },  // Left side
  ];

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(180deg, #1a1a2e 0%, #2d2d5f 50%, #3d3d7f 100%)" }}>
      {/* Pixelated gradient overlay */}
      <div className="absolute inset-0" style={{
        backgroundImage: `
          repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(0,0,0,0.03) 4px, rgba(0,0,0,0.03) 8px),
          repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(0,0,0,0.03) 4px, rgba(0,0,0,0.03) 8px)
        `,
      }} />

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-sm"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: "0 0 2px rgba(255,255,255,0.8)",
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2 + star.delay,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}

      {/* Moon */}
      <motion.div
        className="absolute"
        style={{
          left: "20%",
          top: "10%",
          width: "60px",
          height: "60px",
        }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Moon body - pixel art style */}
        <div className="relative w-full h-full">
          {/* Main moon circle */}
          <div className="absolute inset-0 rounded-lg" style={{
            background: "linear-gradient(135deg, #f0e68c 0%, #daa520 100%)",
            boxShadow: "0 0 20px rgba(240, 230, 140, 0.6), inset -5px -5px 10px rgba(0,0,0,0.2)",
          }} />
          
          {/* Crescent shadow for depth */}
          <div className="absolute top-2 right-2 w-8 h-8 rounded-lg opacity-30" style={{
            background: "radial-gradient(circle, transparent 40%, rgba(139, 69, 19, 0.4) 70%)",
          }} />
          
          {/* Pixel details */}
          <div className="absolute top-4 left-3 w-2 h-2 bg-yellow-200 rounded-sm opacity-40" />
          <div className="absolute bottom-5 right-4 w-3 h-3 bg-yellow-200 rounded-sm opacity-30" />
        </div>
      </motion.div>

      {/* Animated Clouds - Pixel Art Style */}
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="absolute"
          style={{
            top: `${cloud.y}%`,
            width: `${cloud.width}px`,
            height: "40px",
          }}
          initial={{ x: `${cloud.startX}%` }}
          animate={{ x: "120%" }}
          transition={{
            duration: cloud.speed,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Pixel cloud shape */}
          <div className="relative w-full h-full">
            {/* Cloud base */}
            <div className="absolute bottom-0 left-4 right-4 h-4 rounded-sm" style={{
              background: "rgba(139, 125, 190, 0.7)",
              boxShadow: "0 0 10px rgba(139, 125, 190, 0.3)",
            }} />
            
            {/* Cloud puffs */}
            <div className="absolute bottom-2 left-2 w-8 h-8 rounded-md" style={{
              background: "rgba(139, 125, 190, 0.8)",
            }} />
            <div className="absolute bottom-3 left-6 w-12 h-10 rounded-md" style={{
              background: "rgba(139, 125, 190, 0.85)",
            }} />
            <div className="absolute bottom-2 left-12 w-10 h-9 rounded-md" style={{
              background: "rgba(139, 125, 190, 0.8)",
            }} />
            <div className="absolute bottom-1 right-4 w-8 h-7 rounded-md" style={{
              background: "rgba(139, 125, 190, 0.75)",
            }} />
            
            {/* Highlight for depth */}
            <div className="absolute top-4 left-8 w-6 h-3 rounded-sm" style={{
              background: "rgba(180, 170, 220, 0.4)",
            }} />
          </div>
        </motion.div>
      ))}

      {/* Additional twinkling stars layer */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`twinkle-${i}`}
          className="absolute bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: "1px",
            height: "1px",
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Shooting stars */}
      <motion.div
        className="absolute w-16 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent"
        style={{
          left: "70%",
          top: "20%",
          boxShadow: "0 0 4px rgba(255,255,255,0.8)",
        }}
        animate={{
          x: [-100, 200],
          y: [0, 100],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 8,
          ease: "easeOut",
        }}
      />
    </div>
  );
}
