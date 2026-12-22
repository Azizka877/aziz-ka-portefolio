import {  Code2 } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
           © {year} Abdul Aziz Ka. Tous droits réservés.
        </p>
        <p className="text-sm text-muted flex items-center gap-1">
          Fait avec <Code2 size={14} className="text-accent" /> Next.js 16 & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}