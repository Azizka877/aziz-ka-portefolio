import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Conditions d'utilisation | Abdoul Aziz Ka",
  description:
    "Conditions d'utilisation du portfolio de Abdoul Aziz Ka : propriété intellectuelle, responsabilité, liens externes et droit applicable.",
  alternates: { canonical: "/conditions" },
};

export default function ConditionsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Conditions d&apos;<span className="text-gradient">utilisation</span>
          </h1>
          <p className="text-sm text-muted mb-10">Dernière mise à jour : décembre 2026</p>

          <h2 className="text-xl font-semibold mt-10 mb-3">1. Objet et acceptation</h2>
          <p className="text-muted leading-relaxed mb-4">
            Les présentes conditions régissent l&apos;utilisation du portfolio de
            Abdoul Aziz Ka, accessible à l&apos;adresse{" "}
            <span className="text-foreground">aziz-ka-portefolio.vercel.app</span>.
            En naviguant sur ce site, vous acceptez sans réserve les termes
            ci-dessous.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">2. Propriété intellectuelle</h2>
          <p className="text-muted leading-relaxed mb-4">
            L&apos;ensemble des contenus du site — textes, présentation, logo,
            code source du portfolio, CV et marques citées — est protégé par le
            droit de la propriété intellectuelle. Sauf utilisation strictement
            personnelle et privée, toute reproduction, représentation,
            modification ou diffusion, totale ou partielle, sur quelque support
            que ce soit est interdite sans l&apos;autorisation écrite préalable de
            l&apos;éditeur.
          </p>
          <p className="text-muted leading-relaxed mb-4">
            Les technologies et marques tierces mentionnées (Next.js, Vercel,
            Tailwind CSS, Django, Formspree, GitHub, LinkedIn) demeurent la
            propriété de leurs titulaires respectifs.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">3. Utilisation du site</h2>
          <p className="text-muted leading-relaxed mb-4">
            Ce site a pour unique finalité la présentation du parcours, des
            compétences et des projets de l&apos;éditeur, en vue d&apos;opportunités
            professionnelles. Vous vous engagez à ne pas porter atteinte à son
            bon fonctionnement, à ne pas tenter d&apos;accéder indûment à ses
            ressources et à ne pas l&apos;utiliser à des fins frauduleuses.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">4. Disponibilité et responsabilité</h2>
          <p className="text-muted leading-relaxed mb-4">
            L&apos;éditeur s&apos;efforce de maintenir le site accessible et à jour,
            sans garantie d&apos;ininterruptibilité. Les informations diffusées sont
            fournies en l&apos;état et peuvent évoluer. L&apos;éditeur ne saurait être
            tenu responsable des dommages directs ou indirects résultant de
            l&apos;utilisation du site, de l&apos;impossibilité d&apos;y accéder ou de la
            présence d&apos;éventuelles erreurs ou omissions.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">5. Liens externes</h2>
          <p className="text-muted leading-relaxed mb-4">
            Le site renvoie vers des plateformes tierces (GitHub, LinkedIn,
            Formspree, téléchargement du CV). L&apos;éditeur n&apos;exerce aucun
            contrôle sur ces ressources et décline toute responsabilité quant à
            leurs contenus et pratiques.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">6. Droit applicable</h2>
          <p className="text-muted leading-relaxed mb-4">
            Les présentes conditions sont soumises au droit sénégalais. Pour tout
            litige relatif à l&apos;utilisation du site, et à défaut de résolution
            amiable, compétence est attribuée aux juridictions sénégalaises
            compétentes.
          </p>

          <p className="mt-12">
            <Link
              href="/"
              className="text-sm text-accent hover:underline"
            >
              ← Retour à l&apos;accueil
            </Link>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
