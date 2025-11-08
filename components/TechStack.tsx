"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

interface TechBadge {
  name: string;
  category: string;
  description: string;
  color: string;
  level: number; // 1-5 skill level
}

export default function TechStack() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const techStack: TechBadge[] = [
    { name: "TypeScript", category: "Language", description: "Type-safe JavaScript", color: "#3178C6", level: 5 },
    { name: "JavaScript", category: "Language", description: "Dynamic web language", color: "#F7DF1E", level: 5 },
    { name: "Python", category: "Language", description: "Versatile backend lang", color: "#3776AB", level: 4 },
    { name: "Rust", category: "Language", description: "Systems programming", color: "#CE422B", level: 3 },
    { name: "Dart", category: "Language", description: "Flutter development", color: "#0175C2", level: 4 },
    { name: "Solidity", category: "Language", description: "Smart contracts", color: "#363636", level: 3 },
    
    { name: "React", category: "Frontend", description: "UI component library", color: "#61DAFB", level: 5 },
    { name: "Next.js", category: "Frontend", description: "React framework", color: "#000000", level: 5 },
    { name: "TailwindCSS", category: "Frontend", description: "Utility-first CSS", color: "#06B6D4", level: 5 },
    { name: "Three.js", category: "Frontend", description: "3D graphics library", color: "#000000", level: 3 },
    { name: "Framer Motion", category: "Frontend", description: "Animation library", color: "#FF0055", level: 4 },
    
    { name: "Node.js", category: "Backend", description: "JavaScript runtime", color: "#339933", level: 5 },
    { name: "Express", category: "Backend", description: "Web framework", color: "#000000", level: 5 },
    { name: "Fastify", category: "Backend", description: "Fast web framework", color: "#000000", level: 4 },
    { name: "Prisma", category: "Backend", description: "Next-gen ORM", color: "#2D3748", level: 4 },
    { name: "Supabase", category: "Backend", description: "Open source Firebase", color: "#3ECF8E", level: 4 },
    { name: "Firebase", category: "Backend", description: "Google's BaaS", color: "#FFCA28", level: 4 },
    
    { name: "Docker", category: "DevOps", description: "Containerization", color: "#2496ED", level: 4 },
    { name: "AWS", category: "DevOps", description: "Cloud platform", color: "#FF9900", level: 3 },
    { name: "Vercel", category: "DevOps", description: "Deployment platform", color: "#000000", level: 5 },
    { name: "GitHub Actions", category: "DevOps", description: "CI/CD automation", color: "#2088FF", level: 4 },
    
    { name: "PostgreSQL", category: "Database", description: "Relational database", color: "#336791", level: 4 },
    { name: "MongoDB", category: "Database", description: "NoSQL database", color: "#47A248", level: 4 },
    { name: "Redis", category: "Database", description: "In-memory cache", color: "#DC382D", level: 3 },
    
    { name: "Figma", category: "Tools", description: "Design tool", color: "#F24E1E", level: 5 },
    { name: "Photoshop", category: "Tools", description: "Image editing", color: "#31A8FF", level: 4 },
    { name: "Blender", category: "Tools", description: "3D modeling", color: "#F5792A", level: 3 },
    
    { name: "PyTorch", category: "AI/ML", description: "Deep learning", color: "#EE4C2C", level: 3 },
    { name: "Keras", category: "AI/ML", description: "Neural networks", color: "#D00000", level: 3 },
    { name: "Pandas", category: "AI/ML", description: "Data analysis", color: "#150458", level: 4 },
  ];

  const categories = ["All", "Language", "Frontend", "Backend", "DevOps", "Database", "Tools", "AI/ML"];
  
  const filteredTech = selectedCategory === "All" 
    ? techStack 
    : techStack.filter(tech => tech.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "Language": "#FF00FF",
      "Frontend": "#00FFFF",
      "Backend": "#00FF00",
      "DevOps": "#FF9900",
      "Database": "#9D00FF",
      "Tools": "#FF0080",
      "AI/ML": "#FFD700",
    };
    return colors[category] || "#9D00FF";
  };

  return (
    <section className="min-h-screen px-4 py-12 relative overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, #9D00FF 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, #00FFFF 0%, transparent 50%)",
            "radial-gradient(circle at 50% 80%, #FF00FF 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, #9D00FF 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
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
              ⚡ LEVEL 2 UNLOCKED ⚡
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
                src="/goku.gif"
                alt="Goku"
                width={577}
                height={577}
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
              TECH ARSENAL
            </h2>

            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              className="relative"
            >
              <Image
                src="/goku.gif"
                alt="Goku"
                width={577}
                height={577}
                className="rounded-lg"
                unoptimized
              />
            </motion.div>
          </div>
          <p className="text-xl text-purple-300 font-mono mb-8">
            Aditya's Inventory 🎮
          </p>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, idx) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.12, type: "spring", stiffness: 500, damping: 20 }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -5,
                  boxShadow: selectedCategory === category 
                    ? `0 0 20px ${getCategoryColor(category)}, 0 0 40px ${getCategoryColor(category)}`
                    : "5px 5px 0px 0px rgba(0,0,0,1)"
                }}
                whileTap={{ scale: 0.95 }}
                className="pixel-font text-[10px] font-bold px-6 py-3 border-4 border-black rounded-none shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
                style={{
                  backgroundColor: selectedCategory === category ? getCategoryColor(category) : "#1a1a1a",
                  color: selectedCategory === category ? "#000000" : "#FFFFFF",
                }}
              >
                {selectedCategory === category && (
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)`,
                    }}
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
                <span className="relative z-10">{category.toUpperCase()}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {filteredTech.map((tech, index) => {
              const isHovered = hoveredCard === index;
              return (
            <motion.button
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: 0,
                rotateX: isHovered ? 5 : 0,
                rotateY: isHovered ? (mousePosition.x - 50) / 10 : 0,
              }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ 
                delay: index * 0.03, 
                duration: 0.4,
                type: "spring",
                stiffness: 200,
                damping: 20
              }}
              onClick={() => {
                setFlippedCard(flippedCard === index ? null : index);
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setMousePosition({ x, y });
              }}
              whileHover={{ 
                scale: 1.15, 
                y: -12,
                boxShadow: `0 0 30px ${tech.color}, 0 0 60px ${tech.color}40, 0 15px 0px 0px rgba(0,0,0,1)`,
                filter: "brightness(1.3)",
                transition: { duration: 0.15, type: "spring", stiffness: 400, damping: 15 }
              }}
              whileTap={{ scale: 0.95 }}
              className="pixel-font text-xs sm:text-sm font-bold px-6 py-6 border-4 rounded-none shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group h-32 sm:h-36"
              style={{
                backgroundColor: tech.color,
                borderColor: "#000000",
                perspective: "1000px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Ripple effect on click */}
              {flippedCard === index && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  initial={{ scale: 0, opacity: 0.5 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  style={{
                    background: `radial-gradient(circle, ${tech.color} 0%, transparent 70%)`,
                  }}
                />
              )}
              
              {/* Shine effect on hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)",
                }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 0.6 }}
              />
              
              {/* Glow pulse effect */}
              {isHovered && (
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    boxShadow: [
                      `inset 0 0 20px ${tech.color}80`,
                      `inset 0 0 40px ${tech.color}`,
                      `inset 0 0 20px ${tech.color}80`,
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
              <div className="relative z-10 flex flex-col items-center justify-center h-full">
                {flippedCard === index ? (
                  <motion.div 
                    initial={{ rotateY: 90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="text-center space-y-2 px-2"
                  >
                    <div className="text-[10px] text-white/90 font-bold uppercase">{tech.category}</div>
                    <div className="text-xs leading-tight text-white">{tech.description}</div>
                    <div className="flex justify-center gap-1 mt-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          className="w-3 h-3 border-2 border-white"
                          style={{
                            backgroundColor: i < tech.level ? "#FFFFFF" : "transparent",
                            boxShadow: i < tech.level ? "0 0 8px #FFFFFF" : "none",
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    className="text-center"
                    animate={{
                      scale: isHovered ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.div 
                      className="text-4xl sm:text-5xl mb-2"
                      animate={{
                        rotateY: isHovered ? [0, 360] : 0,
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      {tech.name.charAt(0)}
                    </motion.div>
                    <div className="font-bold text-white text-sm sm:text-base drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{tech.name}</div>
                    <div className="text-[8px] text-white/80 mt-1 uppercase">{tech.category}</div>
                  </motion.div>
                )}
              </div>
            </motion.button>
          );})}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
