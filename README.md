# Roxann Boarlaza — Portfolio

Portfolio personnel : développeuse full-stack qui joue aussi avec les données.

**Stack** : React 19 · Vite · Tailwind CSS v4 · Motion · Lenis

## Lancer en local

```bash
npm install
npm run dev
```

## Modifier le contenu

Tout le texte vit dans `src/data/` — pas besoin de toucher aux composants :

- `profile.js` — identité, liens, CV, à propos, parcours, langues, centres d'intérêt
- `projects.js` — les projets (`kind: 'dev' | 'data'` pilote le filtre)
- `skills.js` — compétences et bandeau défilant

La photo est dans `src/assets/roxann.webp`, les CV dans `public/cv/`.

## Déployer

`npm run build` génère `dist/`. Sur Vercel : importer le repo, framework « Vite », rien d'autre à configurer.
