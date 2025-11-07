"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function VisualEffects() {
  return (
    <>
      <div className="vignette" />
      <FloatingOrbs />
      <AnimatedGrid />
    </>
  );
}

function FloatingOrbs() {
  const orbs = [
    { color: "#9D00FF", size: 400, top: "20%", left: "10%", delay: 0 },
    { color: "#FFFFFF", size: 350, top: "60%", right: "10%", delay: 2 },
    { color: "#C77DFF", size: 380, bottom: "20%", left: "50%", delay: 1 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className="floating-orb absolute"
          style={{
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color}40 0%, transparent 70%)`,
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
          }}
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 15 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}
    </div>
  );
}

function AnimatedGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <motion.div
        className="absolute inset-0 grid-pattern opacity-50"
        animate={{
          backgroundPosition: ["0px 0px", "100px 100px"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}
