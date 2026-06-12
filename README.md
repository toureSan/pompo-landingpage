<div align="center">

<img src="public/assets/pompo-app-icon.png" alt="Logo Pompo" width="128" height="128" style="border-radius: 28px;" />

# Pompo — Site vitrine

**L’app qui simplifie vos sorties en famille.**

Landing page marketing pour [Pompo](https://pompo.app) : playdates, activités familiales et communauté de parents.

<br />

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-animations-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)

</div>

---

## À propos

Ce dépôt contient le **site web public** de Pompo : page d’accueil, sections produit, charte de sécurité et pages légales (CGU, confidentialité).

L’expérience reprend l’identité visuelle de l’app mobile — couleurs chaleureuses, logo animé, icônes 3D Icons8 — pour présenter Pompo aux familles avant le téléchargement sur l’App Store ou Google Play.

## Fonctionnalités du site

| Section | Description |
|--------|-------------|
| **Hero** | Accroche, badges stores, preuve sociale |
| **Fonctionnalités** | Carte, playdates, offres partenaires |
| **Familles** | Bénéfices pour les parents et la communauté |
| **Sécurité** | Charte et engagements de modération |
| **CTA** | Téléchargement de l’app |
| **Pages légales** | CGU, politique de confidentialité, charte sécurité |

## Stack technique

- **React 19** + **TypeScript**
- **Vite 8** — build et dev server (`port 5175`)
- **Tailwind CSS 4** — design system Pompo (`pompo-orange`, `pompo-cream`, …)
- **Framer Motion** — animations d’entrée et micro-interactions
- **React Router** — routing multi-pages
- **Three.js / R3F** — éléments 3D (hero, assets interactifs)

## Démarrage rapide

### Prérequis

- Node.js 20+
- npm

### Installation

```bash
git clone <url-du-repo>
cd landingpagepompo
npm install
```

### Développement

```bash
npm run dev
```

Ouvre [http://localhost:5175](http://localhost:5175).

### Build production

```bash
npm run build
npm run preview   # prévisualiser le dossier dist/
```

Le build statique est généré dans `dist/` — prêt pour Firebase Hosting, Vercel, Netlify, etc.

### Lint

```bash
npm run lint
```

## Structure du projet

```
landingpagepompo/
├── public/
│   └── assets/          # Logo, icône app, visuels landing
├── src/
│   ├── components/
│   │   └── landing/     # Header, Hero, Features, Footer, …
│   ├── constants/       # Charte sécurité, brand Pompo
│   ├── lib/             # Motion, Icons8, utils
│   ├── pages/           # Landing, CGU, Confidentialité, …
│   └── index.css        # Tokens Tailwind + animations logo
├── vite.config.ts
└── package.json
```

## Assets & identité

| Fichier | Usage |
|---------|--------|
| `public/assets/pompo-app-icon.png` | Icône app (stores, CTA) |
| `public/assets/pompo-logo-splash-base.png` | Wordmark animé |
| `public/assets/pompo-logo-ear-*.png` | Animation des traits du logo |

Le composant `PompoAnimatedLogo` reproduit l’animation du splash de l’app mobile.

## App mobile

Le code de l’application iOS / Android se trouve dans le dépôt **`pompo/`** (Expo + React Native).

## Licence

Projet privé — © Pompo. Tous droits réservés.

---

<div align="center">

<img src="public/assets/pompo-logo-title.png" alt="Pompo" width="200" />

<br />
<em>Fais grandir la communauté. Simplifie tes sorties en famille.</em>

</div>
