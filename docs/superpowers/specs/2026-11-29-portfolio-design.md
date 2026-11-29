# Portfolio Roxann Boarlaza — Design

## Intention
Un portfolio one-page qui donne l'impression d'avoir été codé à la main par un·e développeur·se front senior : sobre, précis, fluide, avec du caractère. Il sert à décrocher une **alternance**. Positionnement : **« Développeuse full-stack qui joue aussi avec les données »**. Le dev reste le métier principal, la data est un vrai atout en plus.

## Objectifs
- Un recruteur comprend en moins de 5 secondes qui est Roxann, ce qu'elle fait et qu'elle est disponible.
- Trois actions possibles : **la contacter**, **télécharger un CV** (Dev ou Data), **voir son GitHub**.
- Toutes les informations des deux CV apparaissent : profil, 6 projets, compétences, formation, langues, centres d'intérêt.
- Le repo lui-même sert de vitrine React propre.

## Non-objectifs
- Pas de blog, pas de CMS, pas de backend, pas de formulaire de contact côté serveur.
- Pas de version anglaise pour l'instant (structure de contenu prévue pour l'ajouter plus tard).

## Anti-objectifs (échec même si ça marche)
- Un look « généré par IA » : dégradés violet/bleu génériques, emojis partout, glassmorphism partout, textes creux (« passionnée par l'innovation »).
- Des animations qui ralentissent la lecture ou font mal au cœur. Tout respecte `prefers-reduced-motion`.
- Un site lent ou cassé sur mobile.

## Approches considérées
1. **Vite + React + Tailwind + Framer Motion** — **choisie**. Léger, animations fluides, et le code reflète la stack annoncée.
2. Next.js : sur le CV et meilleur pour le SEO, mais trop lourd pour une seule page.
3. HTML/CSS/JS vanilla : le plus léger, mais ne met pas la stack en valeur et s'entretient moins bien.

## Décidé avec Roxann
- Profil hybride dev + data.
- Badge discret « Disponible pour une alternance », facile à retirer.
- Les deux CV en téléchargement.
- Photo affichée.
- Stack : option 1.

## Direction artistique (choix de Claude)
- **Thème** : sombre par défaut (fond encre `#0C0C0E`, surfaces `#141417`, texte `#EDEDEF`, texte secondaire `#8A8A93`) avec un thème clair (fond papier `#F6F5F1`, texte `#111113`). Bascule possible, choix mémorisé.
- **Accent** : un seul accent vif, vert-citron électrique `#C8F05A` (sur fond clair, version plus foncée `#5A7A00` pour le contraste). Il est utilisé avec parcimonie : badge, soulignements, éléments data.
- **Typo** : `Geist` pour le texte et l'UI, `Instrument Serif` *italique* pour quelques mots-clés dans les titres (le contraste sans/serif fait « designer »), `Geist Mono` pour les petites étiquettes techniques et les chiffres. Google Fonts.
- **Animations** : défilement doux (Lenis) ; titres révélés mot par mot ; apparition des sections au scroll (fade + léger décalage) ; boutons « magnétiques » sur desktop ; bandeau défilant des technos ; cartes projets avec léger effet au survol ; filtre projets animé (layout animation). Petite signature data dans le hero : une mini-courbe/sparkline SVG qui se dessine. Aucune animation lourde sur mobile.

## Structure de la page
1. **Nav** fixe minimaliste : logo « RB », liens d'ancre, bascule de thème, bouton « CV ». Menu plein écran sur mobile.
2. **Hero** : badge disponibilité, « Roxann Boarlaza », phrase d'accroche *« Je construis des applications web — et je fais parler les données. »*, photo, CTA « Me contacter » + « Voir mes projets », liens GitHub/LinkedIn, sparkline.
3. **À propos** : texte court à la première personne qui fusionne les deux profils ; 3 à 4 chiffres réels (L3 à HEI, 6 projets, 43 000+ lignes traitées, 3 langues).
4. **Projets** : filtre `Tous / Dev / Data`. 6 cartes : titre, contexte (binôme/équipe/individuel), description, points clés, technos, lien GitHub si disponible.
5. **Compétences** : deux colonnes « Construire » (front, back, BDD, cloud, API/tests) et « Analyser » (analyse, BI, data engineering) + outils communs. Bandeau défilant.
6. **Parcours** : timeline (Licence HEI L3 en cours, Bac mention Bien, Brevet mention Très Bien).
7. **En dehors du code** : langues (malagasy, français, anglais) et centres d'intérêt (tennis, boxe, chant, danse), en petit bloc à la fois personnel et sobre.
8. **Contact** : grand titre, e-mail avec bouton « copier », LinkedIn, GitHub, deux boutons CV.
9. **Footer** : © 2026, « Conçu et codé par Roxann ».

## Contraintes
- Responsive dès 360 px, navigation au clavier, contrastes AA, `alt` sur la photo.
- Contenu centralisé dans `src/data/` pour être modifiable sans toucher aux composants.
- Code lisible, en composants, sans commentaires « IA » ni structure générique.
- Déployable sur Vercel ou GitHub Pages (`npm run build`).

## Choix laissés au builder / pris par Claude
- **Coordonnées** : e-mail, LinkedIn et GitHub uniquement. Le téléphone et l'adresse ne sont pas publiés sur le web, pour la vie privée (ils restent dans les CV téléchargeables).
- **Projets data sans lien GitHub** : lien vers le profil GitHub ou mention « Détails sur demande ».
- **Photo** : extraite du CV PDF, recadrée et optimisée (WebP).
- Les 2 PDF sont copiés dans `public/cv/`.
- Le projet est créé dans `portfolio/` (les anciens dossiers `mon-portfolio`, `portfolio_roxann` ne sont pas touchés).
