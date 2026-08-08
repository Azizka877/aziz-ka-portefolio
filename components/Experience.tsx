"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Développeur Full-Stack — Projet Pigeon Manager",
    company: "Bakeli School / Personnel",
    period: "Nov 2025 – Août 2026",
    description: "App web (Next.js 16) + mobile (React Native) + API Django REST. Visualisation interactive, CI/CD GitHub Actions → Docker → ArgoCD sur AWS.",
  },
  {
    role: "Développement Backend — Django REST",
    company: "Volkeno",
    period: "Août 2025 – Nov 2025",
    description: "Module d'évaluation technique avec tests unitaires Python automatisés, génération d'exercices et sandboxing sécurisé.",
  },
  {
    role: "Développement Frontend — Angular & Tailwind",
    company: "Niane Technologie",
    period: "Déc 2024 – Juin 2025",
    description: "Intégration des sites du Ministère de la Communication et de l'Assemblée Nationale. Optimisation UI/UX et responsive design.",
  },
  {
    role: "Développement Full-Stack — Laravel & React.js",
    company: "Volkeno",
    period: "Jan 2024 – Avr 2024",
    description: "API découpage administratif du Sénégal. Application RH (React.js + Laravel). Application hôtelière (Node.js + Express.js).",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6 bg-card/30" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Expérience <span className="text-gradient">professionnelle</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative flex items-start gap-6 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-accent rounded-full border-4 border-background md:-translate-x-1.5 mt-1.5 z-10" />

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <div className="bg-card border border-border rounded-xl p-6 hover:border-accent/30 transition-colors">
                  <span className="text-xs text-accent font-medium">{exp.period}</span>
                  <h3 className="text-lg font-semibold text-foreground mt-1 mb-1">{exp.role}</h3>
                  <p className="text-sm text-muted mb-2">{exp.company}</p>
                  <p className="text-sm text-muted leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}