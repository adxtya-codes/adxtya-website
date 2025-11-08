"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Send, Github, Linkedin, MessageCircle, RotateCcw, Calendar } from "lucide-react";
import Image from "next/image";

export default function ContactTerminal() {
  const [input, setInput] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setInput("");
        setEmail("");
      }, 3000);
    }
  };

  const handleRestart = () => {
    router.push('/');
  };

  return (
    <section id="contact" className="min-h-screen px-4 py-20 relative flex items-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent"></div>
      <div className="max-w-5xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="inline-block mb-6 px-8 py-3 neon-border-white rounded-full relative overflow-hidden bg-black/50"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/30 via-purple-500/30 to-white/30"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <span className="pixel-font text-xs sm:text-sm neon-text-white relative z-10">
              ⚡ LEVEL 3 UNLOCKED ⚡
            </span>
          </motion.div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              className="relative"
            >
              <Image
                src="/dbz.gif"
                alt="Dragon Ball Z"
                width={188}
                height={188}
                className="rounded-lg"
                unoptimized
              />
            </motion.div>
            
            <motion.h2 
              className="text-5xl sm:text-6xl md:text-8xl font-bold pixel-font"
              animate={{
                textShadow: [
                  "0 0 20px #9D00FF, 0 0 40px #FFFFFF, 0 0 60px #9D00FF",
                  "0 0 30px #FFFFFF, 0 0 50px #9D00FF, 0 0 70px #FFFFFF",
                  "0 0 20px #9D00FF, 0 0 40px #FFFFFF, 0 0 60px #9D00FF",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ color: "#FFFFFF" }}
            >
              CONTACT
            </motion.h2>

            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              className="relative"
            >
              <Image
                src="/dbz.gif"
                alt="Dragon Ball Z"
                width={188}
                height={188}
                className="rounded-lg"
                unoptimized
              />
            </motion.div>
          </div>
          <p className="text-xl text-purple-300 font-mono">
            Let's connect 🚀
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-white/10 to-purple-600/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-black/70 border-2 border-purple-400/50 rounded-3xl p-8 sm:p-12 backdrop-blur-xl overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <div className="mb-6 flex items-center gap-3 relative z-10">
              <motion.div 
                className="w-4 h-4 rounded-full bg-purple-500"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div 
                className="w-4 h-4 rounded-full bg-white"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              />
              <motion.div 
                className="w-4 h-4 rounded-full bg-purple-300"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              />
              <span className="ml-4 text-base font-mono text-white">terminal@aditya <span className="text-purple-400">~</span></span>
            </div>

          {!submitted ? (
            <form 
              action="https://formspree.io/f/xkgpdydy"
              method="POST"
              onSubmit={handleSubmit} 
              className="space-y-6"
            >
              {/* Email Input */}
              <div className="flex items-center gap-2 font-mono">
                <span className="neon-text-green">{'>'}</span>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email..."
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder-purple-300/50 font-mono text-lg"
                  required
                />
                <motion.span 
                  className="text-purple-400 text-xl"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  ▊
                </motion.span>
              </div>

              {/* Message Input */}
              <div className="flex items-center gap-2 font-mono">
                <span className="neon-text-green">{'>'}</span>
                <input
                  type="text"
                  name="message"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Your message..."
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder-purple-300/50 font-mono text-lg"
                  required
                />
                <motion.span 
                  className="text-purple-400 text-xl"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  ▊
                </motion.span>
              </div>

              <motion.button
                type="submit"
                className="relative group/btn w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/50 to-white/50 rounded-xl blur group-hover/btn:blur-lg transition-all"></div>
                <div className="relative flex items-center justify-center gap-3 px-8 py-4 bg-purple-600/80 border-2 border-white/50 rounded-xl backdrop-blur-sm">
                  <Send className="w-5 h-5 text-white" />
                  <span className="font-mono text-white font-bold">SEND MESSAGE</span>
                </div>
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-8"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
                transition={{ duration: 0.5 }}
                className="text-6xl mb-4"
              >
                ✨
              </motion.div>
              <p className="pixel-font text-lg sm:text-xl text-white mb-2">
                MESSAGE SENT!
              </p>
              <p className="text-base text-purple-300 font-mono">
                Thanks for reaching out 🚀
              </p>
            </motion.div>
          )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {[
            { icon: Github, label: "GitHub", href: "https://github.com/adxtya-codes", color: "#333333", hoverColor: "#24292e" },
            { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/aditya-singh-41a895349", color: "#0A66C2", hoverColor: "#004182" },
            { icon: MessageCircle, label: "Discord", href: "https://discord.com/users/795513026752282644", color: "#5865F2", hoverColor: "#4752C4" },
            { icon: Calendar, label: "Book Meeting", href: "https://app.cal.com/aditya-singh-ffnuvy/30min", color: "#292929", hoverColor: "#000000" },
          ].map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="relative group/social"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -8, transition: { duration: 0.1 } }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="pixel-font text-xs sm:text-sm font-bold px-8 py-4 border-4 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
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
                <div className="flex items-center gap-3">
                  <link.icon className="w-6 h-6" />
                  <span>{link.label.toUpperCase()}</span>
                </div>
              </motion.div>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
          className="text-center mb-12"
        >
          <motion.button
            onClick={handleRestart}
            className="pixel-font text-xs sm:text-sm font-bold px-10 py-4 border-4 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            style={{
              backgroundColor: "#FF0080",
              color: "#FFFFFF",
            }}
            whileHover={{ 
              scale: 1.1, 
              y: -8,
              backgroundColor: "#CC0066",
              boxShadow: "6px 6px 0px 0px rgba(0,0,0,1)",
              transition: { duration: 0.1 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center gap-3">
              <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}>
                <RotateCcw className="w-6 h-6" />
              </motion.div>
              <span>RESTART GAME</span>
            </div>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1 }}
          className="text-center"
        >
          <p className="text-base text-white font-mono mb-2">
            Made with <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="inline-block"
            >💜</motion.span> by <span className="text-purple-400 font-bold">Aditya</span>
          </p>
          <p className="text-sm text-purple-300/70 font-mono">
            © 2024 All rights reserved
          </p>
        </motion.div>
      </div>
    </section>
  );
}
