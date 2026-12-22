import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MotionConfig } from "framer-motion";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aziz-ka-portefolio.vercel.app"),
  title: "Abdul Aziz Ka | Développeur Full-Stack — Next.js · Django · React Native",
  description:
    "Portfolio de Abdul Aziz Ka — Développeur Full-Stack à Thiès (Sénégal). Next.js, TypeScript, Django REST, React Native, CI/CD. Disponible en 100 % télétravail.",
  alternates: { canonical: "/" },
    keywords: [
    "développeur full stack",
    "Sénégal",
    "Dakar",
    "télétravail",
    "Next.js",
    "React",
    "TypeScript",
    "Django",
    "Abdul Aziz Ka",
  ],
  openGraph: {
    title: "Abdul Aziz Ka | Développeur Full-Stack",
    description:
      "Développeur Full-Stack — Next.js, TypeScript, Django REST, React Native, CI/CD. Disponible en télétravail.",
    type: "website",
    locale: "fr_FR",
    url: "https://aziz-ka-portefolio.vercel.app/",
    siteName: "Portfolio — Abdul Aziz Ka",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>[style*="opacity:0;"],[style$="opacity:0"]{opacity:1!important;transform:none!important}[style*="translateY(-100px)"]{transform:none!important}</style>',
          }}
        />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}