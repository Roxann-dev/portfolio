export const profile = {
  firstName: 'Roxann',
  lastName: 'Boarlaza',
  role: 'Développeuse full-stack & data',
  location: 'Antananarivo, Madagascar',
  availability: 'Disponible pour une alternance',
  email: 'rofaniry@gmail.com',
  links: {
    github: 'https://github.com/Roxann-dev',
    linkedin: 'https://www.linkedin.com/in/roxann-boarlaza',
  },
  cv: [
    { label: 'CV Développeuse', short: 'Dev', href: '/cv/CV_FullStack_Roxann_Boarlaza.pdf' },
    { label: 'CV Data Analyst', short: 'Data', href: '/cv/CV_DataAnalyst_Roxann_Boarlaza.pdf' },
  ],
}

export const about = {
  paragraphs: [
    "Je suis en troisième année de Licence Informatique à HEI, à Antananarivo. Mon terrain de jeu principal, c'est le web : des API Spring Boot bien rangées en couches, des interfaces React propres, des bases PostgreSQL pensées avant d'être codées.",
    "Et puis il y a les données. Récupérer des mesures via une API, les nettoyer avec pandas, les ranger dans un schéma en étoile, puis les faire parler dans un dashboard Power BI. Les deux se nourrissent : je code mieux depuis que je pense en données, et j'analyse mieux parce que je sais d'où elles viennent.",
    "Je cherche une alternance pour apprendre au contact d'une vraie équipe, livrer des choses utiles, et continuer à progresser vite.",
  ],
  stats: [
    { value: 'L3', label: 'Licence Informatique — HEI' },
    { value: '6', label: 'projets menés de bout en bout' },
    { value: '43k+', label: 'lignes de données transformées' },
    { value: '3', label: 'langues parlées' },
  ],
}

export const education = [
  {
    period: 'En cours',
    title: 'Licence en Informatique',
    tag: 'L3 en cours',
    place: 'Haute École d’Informatique (HEI), Antananarivo',
    detail:
      'Back-end (Java, Spring Boot, PostgreSQL), front-end (React, Next.js, Tailwind), architecture logicielle, analyse de données et outillage (OpenAPI, Git, Docker).',
  },
  {
    period: 'Lycée',
    title: 'Bac français — Maths, Physique-Chimie',
    tag: 'Mention Bien',
    place: 'Lycée Privé Les Joyeux Lurons, Antananarivo',
    detail: 'Spécialisation scientifique.',
  },
  {
    period: 'Collège',
    title: 'Brevet des collèges',
    tag: 'Mention Très Bien',
    place: 'Lycée Privé Les Joyeux Lurons, Antananarivo',
    detail: null,
  },
]

export const languages = [
  { name: 'Malagasy', level: 'Langue maternelle', score: 5 },
  { name: 'Français', level: 'Courant', score: 5 },
  { name: 'Anglais', level: 'Intermédiaire', score: 3 },
]

export const interests = [
  { group: 'Sport', items: ['Tennis', 'Boxe'] },
  { group: 'Arts', items: ['Chant', 'Danse'] },
]
