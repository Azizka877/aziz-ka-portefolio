"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X,  Mail } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

const navLinks = [
  { href: "/#about", label: "À propos" },
  { href: "/#skills", label: "Compétences" },
  { href: "/#projects", label: "Projets" },
  { href: "/#experience", label: "Expérience" },
  { href: "/#contact", label: "Contact" },
  { href: "/cv-abdoul-aziz-ka.pdf", label: "CV", download: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-foreground hover:text-accent transition-colors">
          AAK.
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...(link.download ? { download: "CV-Abdul-Aziz-Ka.pdf" } : {})}
              className={`text-sm transition-colors ${
                link.download
                  ? "px-3 py-1.5 border border-border rounded-lg text-foreground hover:border-accent hover:text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-4 ml-4 border-l border-border pl-4">
            <a href="https://github.com/Azizka877/" target="_blank" rel="noopener noreferrer" aria-label="Profil GitHub de Abdul Aziz Ka" className="p-2.5 -m-2.5 text-muted hover:text-foreground transition-colors">
              <FaGithub size={18} />
            </a>
            <a href="mailto:abdoulaziz.ka877@gmail.com" aria-label="Envoyer un email à Abdul Aziz Ka" className="p-2.5 -m-2.5 text-muted hover:text-foreground transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          className="md:hidden text-foreground p-3 -m-3"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-background/95 backdrop-blur-md border-b border-border"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                {...(link.download ? { download: "CV-Abdul-Aziz-Ka.pdf" } : {})}
                className={`text-sm transition-colors py-2.5 ${
                  link.download
                    ? "px-3 py-2.5 border border-border rounded-lg text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
