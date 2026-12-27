import {  Code2 } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
           © {year} Abdoul Aziz Ka. Tous droits réservés.
        </p>
        <nav className="flex items-center gap-5" aria-label="Liens légaux">
          <Link href="/confidentialite" className="text-sm text-muted hover:text-foreground transition-colors">
            Politique de confidentialité
          </Link>
          <Link href="/conditions" className="text-sm text-muted hover:text-foreground transition-colors">
            Conditions d&apos;utilisation
          </Link>
        </nav>
        <p className="text-sm text-muted flex items-center gap-1">
          Fait avec <Code2 size={14} className="text-accent" /> Next.js 16 & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
