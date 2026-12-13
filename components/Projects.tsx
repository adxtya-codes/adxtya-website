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
      title: "Resume Tailor",
      description:
        "Paste a job description and a resume, as text or a PDF. It drafts a rewrite in the job's own wording, with the original kept beside it so every line can be checked. The prompt forbids adding employers, dates, metrics or skills.",
      stack: ["Next.js", "TypeScript", "OpenAI"],
      github: "https://github.com/adxtya-codes/adxtya-resume-tailor",
      demo: "https://adxtya-resume-tailor.vercel.app",
      color: "cyan",
    },
    {
      title: "gouache",
      description:
        "Upload a photo, pick one of six styles, and an image model repaints it. The result lands in a session gallery and downloads as a PNG. One page, one API route, no accounts, no database.",
      stack: ["Next.js 16", "TypeScript", "OpenAI image edit"],
      github: "https://github.com/adxtya-codes/adxtya-gouache",
      demo: "https://adxtya-gouache.vercel.app",
      color: "pink",
    },
    {
      title: "Practice Room",
      description:
        "An AI mock interviewer. Paste a job description and an anonymised resume, answer three role-specific questions one at a time, and leave with feedback on each answer plus a short plan for what to practise next.",
      stack: ["Next.js", "TypeScript", "Gemini"],
      github: "https://github.com/adxtya-codes/adxtya-mock-interviewer",
      demo: "https://adxtya-mock-interviewer.vercel.app",
      color: "green",
    },
    {
      title: "Remote tech jobs in India",
      description:
        "A reproducible analysis of a 5,000-posting India sample: 614 tech postings, 55 remote-only, none tagged junior. Unlabelled pay and unstated work modes stay visible instead of being filled in.",
      stack: ["Python", "pandas", "SQLite", "SQL"],
      github: "https://github.com/adxtya-codes/adxtya-job-market-analysis",
      demo: "https://adxtya-job-market-analysis.vercel.app",
      color: "cyan",
    },
    {
      title: "Six screens to send one application",
      description:
        "An independent teardown of LinkedIn's Easy Apply, written from the applicant's side: what the six-screen flow costs, three directions to fix it, the metrics I would judge a redesign by, and a clickable before/after prototype.",
      stack: ["Product teardown", "Decision doc", "Prototype"],
      github: "https://github.com/adxtya-codes/adxtya-easyapply-teardown",
      demo: "https://adxtya-portfolio.vercel.app/projects/easy-apply-prototype/",
      color: "pink",
    },
    {
      title: "Real Estate Listings",
      description:
        "A property listing site: public listings with a validated inquiry form, and a staff admin panel behind server-side role checks so listings change without a developer. Leads land in a real inbox; images are stored in Postgres.",
      stack: ["Next.js 16", "Prisma", "PostgreSQL", "NextAuth"],
      github: "https://github.com/adxtya-codes/Real-Estate-Website",
      demo: "https://realtordemo-main.vercel.app",
      color: "green",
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
            Things I built because I needed them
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
                  background: `radial-gradient(circle at center, var(--neon-${project.color}) 0%, transparent 70%)`,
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
                  background: `linear-gradient(90deg, transparent, var(--neon-${project.color}), transparent)`,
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
                        aria-label={`${project.title} source code`}
                        className={`p-2 neon-border-${project.color} rounded-lg transition-all`}
                      >
                        <Github className={`w-4 h-4 neon-text-${project.color}`} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className={`p-2 neon-border-${project.color} rounded-lg transition-all`}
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

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-14 text-xs sm:text-sm font-mono text-neon-cyan opacity-70"
        >
          Longer write-ups on each, plus the code for every card, at{" "}
          <a
            href="https://adxtya-portfolio.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="neon-text-pink underline decoration-dotted"
          >
            adxtya-portfolio.vercel.app
          </a>
        </motion.p>
      </div>
    </section>
  );
}
