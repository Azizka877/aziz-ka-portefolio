"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Briefcase, GraduationCap, Globe } from "lucide-react";

const stats = [
  { icon: Briefcase, value: "21", label: "mois d'activité" },
  { icon: Code2, value: "9", label: "projets réalisés" },
  { icon: GraduationCap, value: "2", label: "diplômes" },
  { icon: Globe, value: "3", label: "stacks maîtrisées" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">
              À propos de <span className="text-gradient">moi</span>
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Développeur full-stack junior basé au Sénégal, avec un parcours atypique :
                après un Master II en Audit et une Licence en Comptabilité, j’ai effectué
                une reconversion réussie vers le développement web via Bakeli School of Technology.
              </p>
              <p>
                Trois projets phares en ligne : <strong className="text-foreground">Pigeon Manager</strong>,
                une application métier complète de gestion de colombier avec volet génétique (calcul du COI,
                pedigree en PDF avec QR code) ; <strong className="text-foreground">Wuro Am</strong>, une
                plateforme immobilière full-stack avec messagerie intégrée et paiement en ligne (PayDunya) ;
                et <strong className="text-foreground">Hoolare Shop</strong>, une marketplace avec paiement
                séquestre et vérification des vendeurs — du frontend Next.js au backend Django modulaire.
              </p>
              <p>
                Je combine rigueur analytique (héritée de la finance) avec une stack technique
                moderne pour livrer des solutions robustes et scalables.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center hover:border-accent/50 transition-colors"
              >
                <stat.icon className="mx-auto mb-3 text-accent" size={24} />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}