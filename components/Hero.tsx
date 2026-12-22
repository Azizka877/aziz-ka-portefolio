"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, ExternalLink, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      {/* Background gradient orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-accent font-medium mb-4 text-sm tracking-wide uppercase"
        >
          Bonjour, je suis
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-foreground mb-6"
        >
          Abdul Aziz <span className="text-gradient">Ka</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-muted mb-8"
        >
          Développeur Full-Stack — Next.js · Django · React Native · CI/CD
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-muted max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          21 mois d’activité technique sur des projets gouvernementaux et édtech.
          Spécialisé dans la livraison d’applications complètes, du frontend à la production cloud.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-accent/90 text-sm font-medium mb-10"
        >
          Disponible pour un poste full stack en 100 % télétravail ou sur site (Thiès / Dakar)
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-accent hover:bg-accent-hover text-white rounded-lg font-medium transition-all flex items-center gap-2"
          >
            Voir mes projets <ExternalLink size={16} />
          </a>
          <a
            href="/cv-abdoul-aziz-ka.pdf"
            download="CV-Abdul-Aziz-Ka.pdf"
            className="px-6 py-3 border border-border hover:border-accent text-foreground rounded-lg font-medium transition-all flex items-center gap-2"
          >
            Télécharger mon CV <Download size={16} />
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-border hover:border-accent text-foreground rounded-lg font-medium transition-all flex items-center gap-2"
          >
            Me contacter <Mail size={16} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            aria-hidden="true"
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDown className="text-muted" size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}