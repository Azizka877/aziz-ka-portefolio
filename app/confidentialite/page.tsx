import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Abdoul Aziz Ka",
  description:
    "Politique de confidentialité du portfolio de Abdoul Aziz Ka : données collectées via le formulaire de contact, hébergement, cookies et vos droits.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Politique de <span className="text-gradient">confidentialité</span>
          </h1>
          <p className="text-sm text-muted mb-10">Dernière mise à jour : décembre 2026</p>

          <h2 className="text-xl font-semibold mt-10 mb-3">1. Éditeur du site</h2>
          <p className="text-muted leading-relaxed mb-4">
            Le présent site est édité par Abdoul Aziz Ka, développeur full-stack,
            Médina Fall, Thiès (Sénégal). Pour toute question relative à cette
            politique de confidentialité :{" "}
            <a
              href="mailto:abdoulaziz.ka877@gmail.com"
              className="text-accent hover:underline"
            >
              abdoulaziz.ka877@gmail.com
            </a>
            .
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">2. Hébergement</h2>
          <p className="text-muted leading-relaxed mb-4">
            Le site est hébergé par Vercel, Inc. (San Francisco, États-Unis) et
            servi depuis son réseau mondial de diffusion de contenu. Vercel peut
            traiter des journaux techniques (adresse IP, date et heure des
            requêtes, navigateur) dans le cadre de l&apos;exploitation et de la
            sécurité de son infrastructure.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">
            3. Données collectées et finalités
          </h2>
          <p className="text-muted leading-relaxed mb-4">
            Le site dispose d&apos;un unique canal de collecte : le formulaire de
            contact. Les informations que vous y saisissez volontairement — nom,
            adresse e-mail et message — sont transmises au service tiers
            Formspree (Formspree, Inc.), qui les achemine par e-mail à
            l&apos;éditeur du site. Ces données servent exclusivement à répondre à
            votre demande (devis, opportunité, question) et ne sont utilisées
            pour aucune autre finalité.
          </p>
          <p className="text-muted leading-relaxed mb-4">
            Aucune donnée n&apos;est collectée à votre insu, aucune donnée n&apos;est
            vendue, louée ou cédée à des tiers à des fins commerciales.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">4. Cookies et mesure d&apos;audience</h2>
          <p className="text-muted leading-relaxed mb-4">
            Ce site ne dépose aucun cookie, n&apos;utilise aucun service de mesure
            d&apos;audience ni de pistage publicitaire, et ne fait fonctionner aucun
            réseau social intégré. Il n&apos;y a donc pas de bandeau de consentement
            à afficher.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">5. Partage et sous-traitants</h2>
          <p className="text-muted leading-relaxed mb-4">
            Deux acteurs techniques interviennent dans le fonctionnement du site :
          </p>
          <ul className="list-disc list-inside text-muted leading-relaxed mb-4 space-y-2">
            <li>
              <strong className="text-foreground">Vercel, Inc.</strong> —
              hébergement et diffusion du site ;
            </li>
            <li>
              <strong className="text-foreground">Formspree, Inc.</strong> —
              acheminement des messages du formulaire de contact{" "}
              <a
                href="https://formspree.io/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                (politique de confidentialité de Formspree)
              </a>
              .
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-10 mb-3">6. Durée de conservation</h2>
          <p className="text-muted leading-relaxed mb-4">
            Les messages reçus via le formulaire sont conservés dans la boîte
            e-mail de l&apos;éditeur le temps du traitement de la demande, puis
            supprimés au plus tard 12 mois après le dernier échange.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">7. Vos droits</h2>
          <p className="text-muted leading-relaxed mb-4">
            Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
            d&apos;opposition et de limitation du traitement des données vous
            concernant. Pour l&apos;exercer, écrivez à{" "}
            <a
              href="mailto:abdoulaziz.ka877@gmail.com"
              className="text-accent hover:underline"
            >
              abdoulaziz.ka877@gmail.com
            </a>{" "}
            en précisant votre demande. Vous pouvez également introduire une
            réclamation auprès de l&apos;autorité de contrôle compétente : la{" "}
            <a
              href="https://www.cdp.sn"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Commission de protection des Données Personnelles du Sénégal
            </a>{" "}
            ou, pour les visiteurs de l&apos;Union européenne, l&apos;autorité de votre
            État membre.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">8. Modifications</h2>
          <p className="text-muted leading-relaxed mb-4">
            La présente politique peut être mise à jour pour tenir compte de
            l&apos;évolution du site ou de la réglementation. La date de dernière
            mise à jour figure en haut de cette page.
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
