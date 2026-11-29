export const projects = [
  {
    id: 'alumni',
    kind: 'dev',
    title: 'Suivi des diplômés HEI',
    context: 'Projet en binôme',
    summary:
      'Application de suivi des diplômés sur un cursus de 3 ans, déployée en serverless sur AWS Lambda.',
    highlights: [
      'Modélisation PostgreSQL avec JPA / Hibernate',
      'Génération asynchrone de PDF et envoi automatique d’e-mails',
      'Export Excel avec Apache POI',
      'UI Thymeleaf, couverte par des tests d’intégration',
    ],
    stack: ['Java', 'Spring Boot', 'Poja', 'PostgreSQL', 'Thymeleaf', 'AWS Lambda'],
    links: [],
  },
  {
    id: 'air-dashboard',
    kind: 'data',
    title: 'Pipeline & dashboard qualité de l’air',
    context: 'Projet individuel',
    summary:
      'Collecte automatisée des données météo et pollution de 5 villes, jusqu’à un dashboard Power BI de 4 pages.',
    highlights: [
      'Ingestion via l’API OpenWeatherMap',
      'Entrepôt PostgreSQL (Neon) en schéma en étoile',
      'Analyse exploratoire sous Python / Google Colab',
      'Mesures DAX pour comparer les villes dans le temps',
    ],
    stack: ['Python', 'pandas', 'PostgreSQL', 'Neon', 'Power BI', 'DAX'],
    links: [],
  },
  {
    id: 'employees',
    kind: 'dev',
    title: 'Employee & Intern Management',
    context: 'Projet universitaire',
    summary:
      'Back-office CRUD pour gérer employés et stagiaires, avec une API documentée par sa spécification OpenAPI.',
    highlights: [
      'API REST Spring Boot en couches Controller · Service · Repository',
      'Interface d’administration React-Admin',
      'Contrat d’API rédigé en OpenAPI',
    ],
    stack: ['Java', 'Spring Boot', 'Poja', 'React-Admin', 'OpenAPI'],
    links: [
      { label: 'Front', href: 'https://github.com/Roxann-dev/employees-admin' },
      { label: 'API', href: 'https://github.com/Roxann-dev/employees-admin-poja' },
    ],
  },
  {
    id: 'etl',
    kind: 'data',
    title: 'ETL qualité de l’air',
    context: 'Projet de groupe · couche Transformation',
    summary:
      'Transformation de fichiers JSON bruts stockés sur S3 en un dataset exploitable de plus de 43 000 lignes.',
    highlights: [
      'Scripts de transformation Python, version déployable sur AWS Lambda',
      'Orchestration des flux avec des DAGs Apache Airflow',
      'Documentation technique et rapport de projet',
    ],
    stack: ['Python', 'Apache Airflow', 'AWS S3', 'AWS Lambda', 'ETL'],
    links: [],
  },
  {
    id: 'expenses',
    kind: 'dev',
    title: 'Personal Expense Tracker',
    context: 'Projet d’équipe',
    summary: 'Application de suivi des dépenses personnelles, de l’authentification jusqu’au modèle de données.',
    highlights: [
      'Authentification sécurisée et gestion des sessions',
      'Modélisation PostgreSQL via Prisma ORM',
      'Travail en équipe : branches, pull requests, conventional commits',
    ],
    stack: ['React', 'Node.js', 'Prisma', 'PostgreSQL'],
    links: [{ label: 'Code', href: 'https://github.com/Roxann-dev/hei-expense-manager' }],
  },
  {
    id: 'ecommerce',
    kind: 'data',
    title: 'Analyse de données e-commerce',
    context: 'Évaluation individuelle',
    summary: 'Consolidation de plusieurs sources de ventes pour en tirer un modèle décisionnel clair.',
    highlights: [
      'Nettoyage et fusion de sources hétérogènes avec pandas',
      'Analyse exploratoire',
      'Modélisation décisionnelle en schéma en étoile',
    ],
    stack: ['Python', 'pandas', 'SQL', 'EDA'],
    links: [],
  },
]
