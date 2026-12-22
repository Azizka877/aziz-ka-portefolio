"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

interface ProjectLink {
  github?: string;
  demo?: string;
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  links: ProjectLink;
  image?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "Pigeon Manager",
    description:
      "Application web complète de gestion de colombier : pigeons, couples, reproductions, cages, ventes, santé et agenda — avec un volet génétique (calcul du COI, coefficient de consanguinité par la méthode tabulaire de Wright) et pedigree exporté en PDF avec QR code de partage. Interface Material 3 responsive (Next.js, Zustand), API Django REST documentée en Swagger, JWT avec rotation et liste noire, PostgreSQL sur Neon. Déploiement continu à chaque push : frontend sur Vercel, backend sur Render. Code de l'API : github.com/Azizka877/pigeon-manager-api",
    tags: ["Next.js", "TypeScript", "Zustand", "Material 3", "Django REST", "PostgreSQL", "Swagger", "CI/CD"],
    links: {
      github: "https://github.com/Azizka877/pigeon-manager-frontend",
      demo: "https://pigeon-manager-frontend.vercel.app/login",
    },
    image: "/screenshots/pigeon-manager.jpg",
    featured: true,
  },
  {
    title: "Wuro Am",
    description:
      "Plateforme immobilière full-stack qui digitalise tout le parcours d'une agence : annonces avec photos (Cloudinary) et localisation précise, recherche multi-critères synchronisée dans l'URL — partageable par simple lien, messagerie intégrée entre l'intéressé et l'annonceur, dossiers de location/achat, notifications et paiement en ligne via PayDunya. Authentification JWT avec refresh token en cookie HttpOnly (rotation et liste noire), PostgreSQL serverless sur Neon. « Wuro Am » signifie « ma maison » en pulaar — pensée pour le marché ouest-africain et la diaspora.",
    tags: ["Next.js", "TypeScript", "Django REST", "PostgreSQL", "JWT", "PayDunya", "CI/CD"],
    links: {
      github: "https://github.com/Azizka877/wuro-am",
      demo: "https://wuro-am.vercel.app/",
    }, 
    image: "/screenshots/wuro-am.jpg",
    featured: true,
  },
  {
    title: "Hoolare Shop",
    description:
      "Marketplace de confiance pour le Sénégal, sans stock : le paiement séquestre protège les fonds jusqu'à la livraison et la fenêtre d'inspection, puis les reverse au vendeur — ou rembourse l'acheteur en cas de litige. Vérification des vendeurs (KYC), inscription par OTP, OTP de remise à usage unique à la livraison, gestion des litiges avec preuves, messagerie interne (bulles vocales) et avis vérifiés réservés aux acheteurs ayant réellement commandé. Monorepo Django 5.1 (10 apps métier, API /api/v1/ documentée en OpenAPI) + Next.js 16, tests E2E Playwright.",
    tags: ["Next.js 16", "React 19", "TanStack Query", "Tailwind CSS 4", "Django 5.1", "DRF", "PostgreSQL", "Playwright"],
    links: {
      github: "https://github.com/Azizka877/hoolaare-shop",
      demo: "https://hoolaare-shop.vercel.app/",
    },
    image: "/screenshots/hoolare-shop.jpg",
    featured: true,
  },
  {
    title: "Bakeli Training",
    description:
      "Module d'évaluation technique backend avec tests unitaires automatisés, génération d'exercices et sandboxing sécurisé.",
    tags: ["Django REST", "Python", "Tests Unitaires", "Sandboxing"],
    links: {  demo: "https://school-training.bakeli.tech/" }, 
    image: "/screenshots/bakeli-training.jpg",
  },
  {
    title: "Plateformes Gouvernementales ",
    description:
      "Intégration frontend des sites du Ministère de la Communication, de l'Assemblée Nationale et de la Présidence.",
    tags: ["Angular", "Tailwind CSS", "UI/UX", "Responsive"],
    links: {  demo: "https://www.mctn.sn/" },
    image: "/screenshots/mctn.jpg",
  },
  {
    title: "API Découpage Sénégal",
    description: "API REST de découpage administratif du Sénégal avec documentation technique complète.",
    tags: ["Laravel", "API REST", "Mintlify"],
    links: {
      github: "https://github.com/Azizka877/ApiRegions",
      demo: "https://senegal-api.fewnu.app/api-reference/endpoint/",
    },
    image: "/screenshots/api-senegal.jpg",
  },
  {
    title: "Known — Plateforme Éducative",
    description:
      "Test technique d'intégration frontend (HTML/CSS/JS) pour Niane Technologie. Site responsive complet avec hero, grille d'enseignants, catalogue de cours et formulaire de contact. Ce test m'a valu l'acceptation du stage parmi plusieurs candidats.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Vercel"],
    links: {
      github: "https://github.com/Azizka877/javascript_integration_stage",
      demo: "https://javascript-integration-stage.vercel.app/",
    },
    image: "/screenshots/known.jpg",
  },
  {
    title: "Plateformes Gouvernementales (Assemblée Nationale)",
    description:
      "Intégration frontend des sites du Ministère de la Communication, de l'Assemblée Nationale et de la Présidence.",
    tags: ["Angular", "Tailwind CSS", "UI/UX", "Responsive"],
    links: {  demo: "https://www.assemblee.sn/" }, 
    image: "/screenshots/assemblee-nationale.jpg",
  },
];

export default function Projects() {
  

  return (
    <section id="projects" className="py-24 px-6" >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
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
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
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
                  </div>
                  <div className="flex items-center gap-3">
                    {project.links.github ? (
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" aria-label={`Code source de ${project.title} sur GitHub`} className="text-muted hover:text-foreground transition-colors">
                        <FaGithub size={20} />
                      </a>
                    ) : (
                      <span title="Code source non public" className="text-muted/40 cursor-not-allowed">
                        <FaGithub size={20} />
                      </span>
                    )}
                    {project.links.demo ? (
                      <a href={project.links.demo} target="_blank" rel="noopener noreferrer" aria-label={`Voir la démo de ${project.title}`} className="text-muted hover:text-foreground transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    ) : (
                      <span title="Démo à venir" className="text-muted/40 cursor-not-allowed">
                        <ExternalLink size={20} />
                      </span>
                    )}
                  </div>
                </div>
                {project.image && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ouvrir la démo de ${project.title}`}
                    className="block mb-5 overflow-hidden rounded-lg border border-border"
                  >
                    <Image
                      src={project.image}
                      alt={`Aperçu du projet ${project.title}`}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="w-full aspect-video object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>
                )}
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