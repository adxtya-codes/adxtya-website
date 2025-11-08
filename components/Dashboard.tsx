"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Github, Linkedin, MessageCircle, Mail, Calendar } from "lucide-react";
import { format } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import Image from "next/image";
import PixelNightSky from "./PixelNightSky";

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState("");
  const [birthdayCountdown, setBirthdayCountdown] = useState(0);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const istTime = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setCurrentTime(istTime);

      // Birthday is February 4th
      const birthday = new Date(now.getFullYear(), 1, 4); // Month is 0-indexed, so 1 = February
      if (now > birthday) {
        birthday.setFullYear(now.getFullYear() + 1);
      }
      const diff = birthday.getTime() - now.getTime();
      const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
      setBirthdayCountdown(days);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/adxtya-codes", color: "#333333", hoverColor: "#24292e" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/aditya-singh-41a895349", color: "#0A66C2", hoverColor: "#004182" },
    { icon: MessageCircle, label: "Discord", href: "https://discord.com/users/795513026752282644", color: "#5865F2", hoverColor: "#4752C4" },
    { icon: Mail, label: "Gmail", href: "mailto:singh.aditya8213@gmail.com", color: "#EA4335", hoverColor: "#C5221F" },
    { icon: Calendar, label: "Book Meeting", href: "https://app.cal.com/aditya-singh-ffnuvy/30min", color: "#292929", hoverColor: "#000000" },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="max-w-7xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="inline-block mb-6 px-8 py-3 neon-border-purple rounded-full relative overflow-hidden bg-black/50"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-900/50 via-white/20 to-purple-900/50"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <span className="pixel-font text-xs sm:text-sm neon-text-purple relative z-10">
              ⚡ LEVEL 1 UNLOCKED ⚡
            </span>
          </motion.div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              className="relative"
            >
              <Image
                src="/naruto.gif"
                alt="Naruto"
                width={188}
                height={188}
                className="rounded-lg"
                unoptimized
              />
            </motion.div>
            
            <h2 
              className="text-5xl sm:text-6xl md:text-8xl font-bold pixel-font"
              style={{ 
                color: "#FFFFFF",
                textShadow: "0 0 20px #9D00FF, 0 0 40px #FFFFFF"
              }}
            >
              COMMAND CENTER
            </h2>

            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              className="relative"
            >
              <Image
                src="/naruto.gif"
                alt="Naruto"
                width={188}
                height={188}
                className="rounded-lg"
                unoptimized
              />
            </motion.div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.3 }}
            whileHover={{ 
              scale: 1.05, 
              y: -8,
              boxShadow: "0 0 25px rgba(158, 158, 158, 0.5), 8px 8px 0px 0px rgba(0,0,0,1)",
              transition: { duration: 0.15, type: "spring", stiffness: 400, damping: 17 }
            }}
            className="pixel-font font-bold px-8 py-10 border-4 border-black rounded-none shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group"
            style={{ 
              background: "linear-gradient(135deg, #4A5568 0%, #2D3748 100%)",
            }}
          >
            {/* Animated corner accent */}
            <motion.div
              className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/20 to-transparent"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="text-center space-y-4 relative z-10">
              <div className="text-gray-400 text-xs tracking-widest">SYSTEM TIME</div>
              <div className="text-3xl sm:text-4xl font-bold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.3)]">
                {currentTime}
              </div>
              <div className="text-gray-400 text-xs tracking-widest">[IST]</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.3 }}
            whileHover={{ 
              scale: 1.05, 
              y: -8,
              boxShadow: "0 0 30px rgba(255, 179, 0, 0.6), 8px 8px 0px 0px rgba(0,0,0,1)",
              transition: { duration: 0.15, type: "spring", stiffness: 400, damping: 17 }
            }}
            className="pixel-font font-bold px-8 py-10 border-4 border-black rounded-none shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group"
            style={{ 
              background: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
            }}
          >
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <div className="text-center space-y-3 relative z-10">
              <div className="text-amber-950 text-sm tracking-widest font-bold">USER INFO</div>
              <div className="text-2xl text-white font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">adxtya</div>
              <div className="text-amber-100 text-base font-semibold">v21.11.07</div>
              <div className="inline-block px-3 py-1 bg-amber-950/40 border-2 border-amber-950 text-xs text-amber-100 font-bold">STABLE</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.3 }}
            whileHover={{ 
              scale: 1.05, 
              y: -8,
              boxShadow: "0 0 35px rgba(255, 0, 255, 0.7), 8px 8px 0px 0px rgba(0,0,0,1)",
              transition: { duration: 0.15, type: "spring", stiffness: 400, damping: 17 }
            }}
            className="pixel-font font-bold px-8 py-10 border-4 border-black rounded-none shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group"
            style={{ 
              background: "linear-gradient(135deg, #FF00FF 0%, #C700C7 100%)",
            }}
          >
            {/* Pulsing glow */}
            <motion.div
              className="absolute inset-0"
              animate={{
                boxShadow: [
                  "inset 0 0 20px rgba(255,255,255,0.1)",
                  "inset 0 0 40px rgba(255,255,255,0.2)",
                  "inset 0 0 20px rgba(255,255,255,0.1)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="text-center space-y-4 relative z-10">
              <div className="text-white text-sm tracking-widest font-bold">MISSION</div>
              <div className="text-base text-white/95 leading-relaxed">Debugging the universe</div>
              <div className="border-t-2 border-white/40 pt-4 mt-4">
                <div className="text-white text-xs tracking-widest font-bold">MILESTONE</div>
                <div className="text-sm text-white mt-2 font-semibold">Birthday in {birthdayCountdown} days</div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="relative group mb-16"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-white/10 to-purple-600/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-black/60 border-2 border-white/30 rounded-3xl p-8 sm:p-12 backdrop-blur-xl overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-lg sm:text-xl md:text-2xl text-center mb-8 leading-relaxed text-white space-y-4"
            >
              <p>
                Hi there, I'm <motion.span 
                  className="font-bold inline-block bg-gradient-to-r from-purple-400 via-white to-purple-400 bg-clip-text text-transparent"
                  animate={{ 
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ backgroundSize: "200% auto" }}
                >Aditya</motion.span> — a full-stack developer focused on performance, scalability, and design precision.
              </p>
              <p className="text-purple-200">
                I enjoy building systems that not only work seamlessly but also feel effortless to use.
              </p>
              <p className="text-purple-300">
                Constantly learning, I thrive on exploring new tools, frameworks, and ideas that shape the modern web.
              </p>
              
              {/* GitHub Projects Line */}
              <motion.p 
                className="text-lg sm:text-xl font-bold mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
              >
                <span className="bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-cyan-400 via-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse" style={{ backgroundSize: "200% auto" }}>
                  ✨ All my projects are on GitHub for you to check out!
                </span>
              </motion.p>
            </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") || link.href.startsWith("mailto") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -8, transition: { duration: 0.1 } }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="pixel-font text-xs sm:text-sm font-bold px-6 py-3 border-4 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
                  style={{
                    backgroundColor: link.color,
                    borderColor: "#000000",
                    color: "#FFFFFF",
                  }}
                  whileHover={{
                    backgroundColor: link.hoverColor,
                    boxShadow: "6px 6px 0px 0px rgba(0,0,0,1)",
                    transition: { duration: 0.05 }
                  }}
                >
                  <div className="flex items-center gap-2">
                    <link.icon className="w-5 h-5" />
                    <span>{link.label.toUpperCase()}</span>
                  </div>
                </motion.div>
              </motion.a>
            ))}
          </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
