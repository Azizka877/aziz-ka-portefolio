# Portfolio — Abdul Aziz Ka

Portfolio personnel de développeur full-stack, construit avec **Next.js 16**, **TypeScript**, **Tailwind CSS v4** et **Framer Motion**.

🔗 [Voir en ligne](https://aziz-ka-portefolio.vercel.app/)

---

## 🚀 Stack technique

| Technologie | Rôle |
|-------------|------|
| **Next.js 16** | Framework React avec App Router et Server Components |
| **TypeScript** | Typage strict pour la fiabilité du code |
| **Tailwind CSS v4** | Styling utility-first, configuration via `@theme` |
| **Framer Motion** | Animations fluides et scroll-triggered |
| **Lucide React** | Icônes d'interface |
| **React Icons** | Icônes de marques (GitHub, LinkedIn) |
| **Formspree** | Envoi de formulaire de contact sans backend |
| **Vercel** | Hébergement et déploiement continu |

---

## 📁 Structure du projet

```
aziz-ka-portefolio/
├── app/
│   ├── layout.tsx           # Root layout avec Inter font + metadata
│   ├── page.tsx             # Page principale (assemblage des sections)
│   ├── globals.css          # Tailwind v4 config + custom theme
│   ├── robots.ts            # robots.txt généré au build
│   ├── sitemap.ts           # sitemap.xml généré au build
│   └── opengraph-image.tsx  # Image de partage 1200×630 générée au build
├── components/
│   ├── Navbar.tsx           # Navigation fixe avec blur backdrop
│   ├── Hero.tsx             # Section d'accueil animée
│   ├── About.tsx            # Présentation + stats animées
│   ├── Skills.tsx           # Grille de compétences par catégorie
│   ├── Projects.tsx         # Cartes de projets (vedette + secondaires)
│   ├── Experience.tsx       # Timeline verticale animée
│   ├── Contact.tsx          # Formulaire + infos de contact
│   └── Footer.tsx           # Footer minimal
├── public/
│   └── cv-abdoul-aziz-ka.pdf  # CV téléchargeable
├── next.config.ts           # Config Next.js (export statique)
├── postcss.config.mjs       # Config PostCSS pour Tailwind v4
└── tsconfig.json            # Paths `@/*` configurés
```

---

## 🛠️ Installation

### Prérequis

- [Node.js](https://nodejs.org/) ≥ 18
- [pnpm](https://pnpm.io/) (recommandé)

### Étapes

```bash
# 1. Cloner le repository
git clone https://github.com/Azizka877/aziz-ka-portefolio.git
cd aziz-ka-portefolio

# 2. Installer les dépendances
pnpm install

# 3. Lancer le serveur de développement
pnpm dev

# 4. Ouvrir http://localhost:3000
```

### Build production

```bash
pnpm build
```

Le dossier `out/` est généré pour un déploiement statique.

---

## 🎨 Design system

### Couleurs

| Token | Valeur | Usage |
|-------|--------|-------|
| `background` | `#0a0a0a` | Fond principal (dark mode) |
| `foreground` | `#f5f5f5` | Texte principal |
| `card` | `#1e1e1e` | Fond des cartes |
| `accent` | `#3b82f6` | Boutons, liens, highlights |
| `muted` | `#a1a1aa` | Texte secondaire |
| `border` | `#27272a` | Bordures subtiles |

### Typographie

- **Police** : Inter (Google Fonts)
- **Hero** : 48–64px bold
- **Titres de section** : 32px semibold
- **Corps** : 16px regular, line-height 1.6

---

## ✨ Fonctionnalités

- **Single-page** avec navigation fluide par ancres
- **Animations** : fade-in, slide-up, hover glow, staggered reveal
- **Responsive** : mobile-first, breakpoints md (768px)
- **Dark mode natif** : palette conçue pour le dark
- **Formulaire de contact fonctionnel** : via Formspree
- **QR code intégré** : vers le portfolio (sur le CV)
- **SEO optimisé** : metadata, balises sémantiques, performance

---

## 📝 Personnalisation

### Modifier le formulaire de contact

Dans `components/Contact.tsx`, remplace l'endpoint Formspree :

```typescript
const response = await fetch("https://formspree.io/f/TON_ID", {
```

Crée ton formulaire gratuit sur [formspree.io](https://formspree.io).

### Ajouter un projet

Dans `components/Projects.tsx`, ajoute un objet au tableau `projects` :

```typescript
{
  title: "Mon Nouveau Projet",
  description: "Description courte et impactante.",
  tags: ["Next.js", "Django", "PostgreSQL"],
  links: { github: "https://github.com/...", demo: "https://..." },
  featured: false,
}
```

### Modifier les couleurs

Dans `app/globals.css`, ajuste les variables `@theme` :

```css
@theme {
  --color-accent: #e85d04;  /* orange personnalisé */
}
```

---

## 🚀 Déploiement

### Vercel (recommandé)

```bash
# Installer Vercel CLI
pnpm add -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod
```

Ou connecte directement ton repo GitHub sur [vercel.com](https://vercel.com) pour un déploiement automatique à chaque push.

---

## 📄 Licence

MIT — Libre d'utilisation et de modification.

---

**Fait avec ❤️ par Abdul Aziz Ka**
