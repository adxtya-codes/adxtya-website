"use client";

import { useEffect, useRef } from "react";

interface SoundManagerProps {
  enabled: boolean;
}

export default function SoundManager({ enabled }: SoundManagerProps) {
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!enabled) return;

    if (typeof window !== "undefined" && "AudioContext" in window) {
      audioContextRef.current = new AudioContext();
    }

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !audioContextRef.current) return;

    const playHoverSound = () => {
      const ctx = audioContextRef.current;
      if (!ctx) return;

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = 800;
      oscillator.type = "sine";

      gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.1);
    };

    const playClickSound = () => {
      const ctx = audioContextRef.current;
      if (!ctx) return;

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = 1200;
      oscillator.type = "square";

      gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.15);
    };

    const buttons = document.querySelectorAll("button, a");
    buttons.forEach((button) => {
      button.addEventListener("mouseenter", playHoverSound);
      button.addEventListener("click", playClickSound);
    });

    return () => {
      buttons.forEach((button) => {
        button.removeEventListener("mouseenter", playHoverSound);
        button.removeEventListener("click", playClickSound);
      });
    };
  }, [enabled]);

  return null;
}
