# Maison Vitchi

Site vitrine React moderne pour une maison de joaillerie de luxe à Casablanca. Le projet utilise Vite, React Router, Framer Motion et une architecture par composants réutilisables. Il est configuré pour un déploiement direct sur GitHub Pages avec `gh-pages`.

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

Le serveur Vite démarre par défaut sur:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

La version de production est générée dans le dossier `dist/`.

## Déploiement GitHub Pages

Installez la dépendance de déploiement si elle n'est pas encore présente:

```bash
npm install gh-pages --save-dev
```

Puis déployez:

```bash
npm run deploy
```

Le script `predeploy` exécute automatiquement `npm run build`, puis `gh-pages` publie le dossier `dist/` sur la branche `gh-pages`.

## Commandes Git

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin REPOSITORY_URL
git push -u origin main
```

Remplacez `REPOSITORY_URL` par l'URL de votre dépôt GitHub.

## Structure Du Projet

```text
src/
├── components/
│   ├── Navbar/
│   ├── Hero/
│   ├── LuxuryCollections/
│   ├── FeaturedProducts/
│   ├── BrandStory/
│   ├── WhyChooseUs/
│   ├── Testimonials/
│   ├── Gallery/
│   ├── Contact/
│   ├── Footer/
│   ├── SectionTitle/
│   └── WhatsAppButton/
├── pages/
├── assets/
├── data/
├── utils/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Notes De Déploiement

- Le projet utilise `HashRouter`, ce qui évite les erreurs 404 lors d'un rafraîchissement de page sur GitHub Pages.
- Vite est configuré avec `base: './'` afin que les fichiers JavaScript, CSS et assets fonctionnent depuis une URL de type `https://utilisateur.github.io/depot/`.
- Le champ `homepage` dans `package.json` est configuré pour GitHub Pages. Si votre dépôt ne s'appelle pas `gold`, mettez à jour cette URL avec le nom exact du dépôt.
