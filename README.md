# Landing Page — Lorem Ipsum

Une landing page moderne et animée d'une seule page, construite avec **React 18**, **TypeScript**, **Tailwind CSS** et **Framer Motion**.

Démo en ligne : **https://djibzi.github.io/landing-page-demo-1/**

---

## À propos

Ce projet est une vitrine front-end : une page d'accueil responsive conçue comme une démonstration visuelle et technique. Elle illustre comment assembler un ensemble cohérent de sections marketing (hero, services, à propos, témoignages, contact) avec des animations soignées, un design system simple (Tailwind + tokens) et une architecture React lisible.

Tout le contenu textuel est du **Lorem Ipsum** volontairement générique. L'objectif n'est pas d'exposer une vraie activité, mais de servir de base réutilisable : fork du repo, remplacement du texte, des couleurs et du logo, et la page est prête à être adaptée à n'importe quel client ou produit.

Aucun backend, aucune base de données, aucun tracking — c'est une page statique pure, déployée sur GitHub Pages via GitHub Actions.

## Fonctionnalités

- Mise en page entièrement responsive (mobile-first)
- Navigation à défilement fluide avec en-tête collant
- Hero animé avec mouvement lettre par lettre et tracés SVG flottants
- Cartes en glass-morphism, dégradés et effets de survol subtils
- Grille de services avec icônes Lucide
- Section témoignages avec notation par étoiles
- Formulaire de contact avec validation côté client
- Bandeau de statistiques animé (marquee)
- Bouton de retour en haut de page

## Stack technique

| Couche         | Outil                                |
| -------------- | ------------------------------------ |
| Framework      | React 18 + TypeScript                |
| Build          | Vite 6                               |
| Styles         | Tailwind CSS 3                       |
| Animations     | Framer Motion                        |
| Icônes         | lucide-react                         |
| Typographies   | Inter + Space Grotesk (Google Fonts) |
| Déploiement    | GitHub Pages (via GitHub Actions)    |

## Démarrage

Prérequis : **Node.js 20+** et **npm**.

```bash
# Installer les dépendances
npm install

# Lancer le serveur de dev (http://localhost:5173)
npm run dev

# Vérification des types + build de production
npm run build

# Prévisualiser le build de production en local
npm run preview
```

## Structure du projet

```
src/
├── components/          # Sections de l'UI et primitives
│   ├── ui/             # Composants réutilisables
│   ├── icons/          # Variantes d'icônes
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── About.tsx
│   ├── Testimonials.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── ScrollToTop.tsx
├── data/               # Contenu statique (services, témoignages, navigation)
├── hooks/              # Hooks React personnalisés
├── lib/                # Utilitaires
├── types/              # Types TypeScript partagés
└── main.tsx            # Point d'entrée de l'application
```

## Déploiement

Chaque push sur `main` déclenche le workflow défini dans [.github/workflows/deploy.yml](.github/workflows/deploy.yml), qui :

1. Récupère le dépôt
2. Installe les dépendances avec `npm ci`
3. Build le site (`npm run build`)
4. Téléverse le dossier `dist/` en tant qu'artefact Pages
5. Déploie sur GitHub Pages

L'option `base` de Vite est fixée à `/landing-page-demo-1/` pour que les assets se résolvent correctement sous le sous-chemin de GitHub Pages.

## Notes

Tout le texte du site est du **Lorem Ipsum de remplissage**. C'est une vitrine front-end — pas de backend, pas de base de données, pas de tracking.

## Licence

MIT
