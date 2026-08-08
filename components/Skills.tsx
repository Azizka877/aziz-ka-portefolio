"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["Next.js 16", "React.js", "React Native", "TypeScript", "TanStack Query", "Zustand", "Zod", "Tailwind CSS", "Shadcn/ui"],
  },
  {
    title: "Backend",
    skills: ["Django REST", "Laravel", "PHP", "Python", "Node.js", "Express.js", "PostgreSQL", "Prisma"],
  },
  {
    title: "DevOps & Outils",
    skills: ["Git", "GitHub Actions", "Docker", "ArgoCD", "AWS", "Vercel", "Figma"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6 bg-card/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Compétences <span className="text-gradient">techniques</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Stack moderne et cohérente, du frontend interactif au déploiement cloud automatisé.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition-all"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-background border border-border rounded-lg text-sm text-muted hover:border-accent hover:text-accent transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}