"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, ExternalLink, Smartphone, Monitor } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const projects = [
  {
    title: "Pigeon Manager",
    description: "Application métier complète de gestion d'élevage de pigeons. Visualisation interactive des cages, arbre généalogique, gestion des couples et reproductions.",
    tags: ["Next.js 16", "React Native", "Django REST", "TanStack Query", "Zod", "Tailwind", "Docker", "CI/CD"],
    links: { github: "https://github.com/Azizka877/", demo: "https://aziz-ka-portefolio.vercel.app/" },
    featured: true,
    platforms: ["web", "mobile"],
  },
  {
    title: "Bakeli Training",
    description: "Module d'évaluation technique backend avec tests unitaires automatisés, génération d'exercices et sandboxing sécurisé.",
    tags: ["Django REST", "Python", "Tests Unitaires"],
    links: { github: "https://github.com/Azizka877/", demo: "https://school-training.bakeli.tech/" },
    featured: false,
  },
  {
    title: "Plateformes Gouvernementales",
    description: "Intégration frontend des sites du Ministère de la Communication, de l'Assemblée Nationale et de la Présidence.",
    tags: ["Angular", "Tailwind CSS", "UI/UX", "Responsive"],
    links: { github: "https://github.com/Azizka877/", demo: "https://www.mctn.sn/" },
    featured: false,
  },
  {
    title: "API Découpage Sénégal",
    description: "API REST de découpage administratif du Sénégal avec documentation technique complète.",
    tags: ["Laravel", "API REST", "Mintlify"],
    links: { github: "https://github.com/Azizka877/", demo: "https://senegal-api.fewnu.app/api-reference/endpoint/" },
    featured: false,
  },
  {
    title: "Known — Plateforme Éducative",
    description: "Test technique d'intégration frontend (HTML/CSS/JS) pour Niane Technologie. Site responsive complet avec hero, grille d'enseignants, catalogue de cours et formulaire de contact. Ce test m'a valu l'acceptation du stage parmi plusieurs candidats.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Vercel"],
    links: { github: "https://github.com/Azizka877/known-integration", demo: "https://javascript-integration-stage.vercel.app/" },
    featured: false,
  },
  {
    title: "MonAgence",
    description: "Site complet d'agence immobilière intégré from scratch. Hero avec gradient, filtres de recherche dynamiques, grille de biens immobiliers avec cards détaillées (surface, pièces, prix), section features et formulaire de contact. Design responsive.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Render"],
    links: { github: "https://github.com/Azizka877/", demo: "https://my-agence.onrender.com" },
    featured: false,
  },
  {
    title: "Inventory Product",
    description: "Application full-stack de gestion d'inventaire et de produits. Focus sur la logique métier Laravel : CRUD complet, relations entre entités, validation des données, authentification. Déployée sur Render.",
    tags: ["Laravel", "PHP", "MySQL", "Blade", "Full-Stack"],
    links: { github: "https://github.com/Azizka877/", demo: "https://inventory-product.onrender.com" },
    featured: false,
  },

];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Projets <span className="text-gradient">récents</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Sélection de projets personnels et professionnels, du prototype à la production.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group bg-card border rounded-xl overflow-hidden hover:border-accent/50 transition-all ${
                project.featured ? "md:col-span-2 border-accent/30" : "border-border"
              }`}
            >
              <div className={`bg-gradient-to-br from-accent/5 to-transparent p-8 ${project.featured ? "md:p-10" : "p-6"}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs rounded-full font-medium">
                          Projet phare
                        </span>
                      )}
                    </div>
                    {project.platforms && (
                      <div className="flex items-center gap-3 mb-3">
                        <span className="flex items-center gap-1 text-xs text-muted">
                          <Monitor size={12} /> Web
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted">
                          <Smartphone size={12} /> Mobile
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors">
                      <FaGithub size={20} />
                    </a>
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <p className="text-muted mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 bg-background border border-border rounded-md text-xs text-muted">
                      {tag}
                    </span>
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