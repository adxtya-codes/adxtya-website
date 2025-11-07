"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Rocket } from "lucide-react";

interface Project {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  demo?: string;
  color: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "AI Chat Platform",
      description: "Real-time chat application with AI-powered responses and sentiment analysis",
      stack: ["Next.js", "OpenAI", "WebSocket", "Prisma"],
      github: "https://github.com/adxtya-codes",
      demo: "https://demo.example.com",
      color: "neon-cyan",
    },
    {
      title: "E-Commerce Dashboard",
      description: "Full-stack admin dashboard with analytics, inventory management, and payment processing",
      stack: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com/adxtya-codes",
      demo: "https://demo.example.com",
      color: "neon-pink",
    },
    {
      title: "3D Portfolio Showcase",
      description: "Interactive 3D portfolio with WebGL animations and immersive user experience",
      stack: ["Three.js", "React", "GSAP", "Blender"],
      github: "https://github.com/adxtya-codes",
      demo: "https://demo.example.com",
      color: "neon-green",
    },
    {
      title: "Blockchain Wallet",
      description: "Secure cryptocurrency wallet with multi-chain support and DeFi integration",
      stack: ["Solidity", "Ethers.js", "React", "Web3"],
      github: "https://github.com/adxtya-codes",
      demo: "https://demo.example.com",
      color: "neon-cyan",
    },
    {
      title: "ML Image Classifier",
      description: "Deep learning model for image classification with 95% accuracy",
      stack: ["PyTorch", "FastAPI", "React", "Docker"],
      github: "https://github.com/adxtya-codes",
      demo: "https://demo.example.com",
      color: "neon-pink",
    },
    {
      title: "Social Media Analytics",
      description: "Real-time social media analytics dashboard with sentiment tracking",
      stack: ["Python", "Next.js", "PostgreSQL", "Redis"],
      github: "https://github.com/adxtya-codes",
      demo: "https://demo.example.com",
      color: "neon-green",
    },
  ];

  return (
    <section className="min-h-screen px-4 py-20 relative">
      <div className="max-w-7xl mx-auto">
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
            className="inline-block mb-6 px-8 py-3 neon-border-purple rounded-full relative overflow-hidden bg-black/50"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-900/50 via-white/20 to-purple-900/50"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <span className="pixel-font text-xs sm:text-sm neon-text-purple relative z-10">
              ⚡ LEVEL 3 UNLOCKED ⚡
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-gradient mb-4">
            MISSIONS
          </h2>
          <p className="text-lg text-neon-pink font-mono flicker">
            Completed quests and achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`glassmorphism neon-border-${project.color} rounded-lg p-6 relative overflow-hidden group holographic-card`}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at center, var(--${project.color}) 0%, transparent 70%)`,
                }}
              />
              <motion.div
                className="absolute top-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  background: `linear-gradient(90deg, transparent, var(--${project.color}), transparent)`,
                }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <Rocket className={`w-8 h-8 neon-text-${project.color}`} />
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="flex gap-2"
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-2 neon-border-${project.color} rounded-lg hover:bg-${project.color} hover:bg-opacity-10 transition-all`}
                      >
                        <Github className={`w-4 h-4 neon-text-${project.color}`} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-2 neon-border-${project.color} rounded-lg hover:bg-${project.color} hover:bg-opacity-10 transition-all`}
                      >
                        <ExternalLink className={`w-4 h-4 neon-text-${project.color}`} />
                      </a>
                    )}
                  </motion.div>
                </div>

                <h3 className={`text-xl font-bold neon-text-${project.color} mb-3`}>
                  {project.title}
                </h3>

                <p className="text-sm text-neon-cyan mb-4 font-mono leading-relaxed opacity-80">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + techIndex * 0.05 }}
                      className={`text-xs px-3 py-1 neon-border-${project.color} rounded-full neon-text-${project.color} font-mono`}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
