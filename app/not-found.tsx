import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 text-center">
      <div>
        <p className="text-accent font-medium mb-4 text-sm tracking-wide uppercase">
          Erreur 404
        </p>
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
          Page <span className="text-gradient">introuvable</span>
        </h1>
        <p className="text-muted max-w-md mx-auto mb-10 leading-relaxed">
          Cette page n&apos;existe pas ou a été déplacée. Revenez à l&apos;accueil
          pour découvrir mes projets, mon parcours et me contacter.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 bg-accent hover:bg-accent-hover text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Retour à l&apos;accueil
          </Link>
          <Link
            href="/#projects"
            className="px-6 py-3 border border-border hover:border-accent text-foreground rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <FolderOpen size={16} /> Voir mes projets
          </Link>
        </div>
      </div>
    </main>
  );
}