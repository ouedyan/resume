import type { ResumeContent } from "./types";

export const frenchResume = {
  locale: "fr",
  seo: {
    description:
      "Ingénieur logiciel senior spécialisé en Flutter, sécurité Spring Boot, Next.js, Google Cloud et mise en production de plateformes fiables.",
  },
  sections: {
    workExperience: "Expérience professionnelle",
    education: "Formation",
    openSource: "Projets open source sélectionnés",
    technicalSkills: "Compétences techniques",
    languages: "Langues",
  },
  actions: {
    downloadPdf: "Télécharger le CV en PDF",
    switchLanguage: "Changer la langue du CV",
  },
  labels: {
    present: "Aujourd’hui",
  },
  profile: {
    name: "Yan OUEDRAOGO",
    headline: "Ingénieur logiciel senior full-stack et plateforme",
    location: "Ouagadougou, Burkina Faso",
    email: "yanouedraogo5@gmail.com",
    phone: "+226 56 71 06 42",
    linkedin: {
      label: "linkedin.com/in/ouedyan",
      url: "https://www.linkedin.com/in/ouedyan",
    },
    github: {
      label: "github.com/ouedyan",
      url: "https://github.com/ouedyan",
    },
    summary:
      "Ingénieur logiciel senior et fondateur de SELINEXT, avec plus de six ans d’expérience dans la conception de produits web et mobiles, de backends sécurisés et de plateformes cloud, de l’étude à l’exploitation. Réalisations récentes : une plateforme de formation et d’évaluation pour un groupe bancaire, MoovTrack (plateforme de suivi de localisation sur le web, Android et iOS) et des missions pour des équipes en Turquie et en Afrique du Sud, avec une attention particulière portée à la sécurité, aux performances et à la fiabilité.",
    currentRole: "Fondateur et ingénieur logiciel principal",
    currentOrganization: {
      name: "SELINEXT",
      url: "https://www.selinext.com",
    },
  },
  experience: [
    {
      id: "selinext",
      company: "SELINEXT",
      location: "Ouagadougou, Burkina Faso",
      website: "https://www.selinext.com",
      role: "Fondateur et ingénieur logiciel principal",
      startDate: "2024-09",
      endDate: null,
      summary:
        "Création et direction d’une société d’ingénierie, de conseil et de produits numériques : plateformes réalisées pour des clients, produits propres et assistance à maîtrise d’ouvrage.",
      projects: [
        {
          id: "coris-sic",
          name: "Plateforme de formation et d’évaluation Coris SIC",
          bullets: [
            "Pilotage de l’ingénierie de bout en bout avec Next.js, React, Spring Boot, Java, PostgreSQL, Nginx et Google Cloud Platform, jusqu’à la mise en production et l’exploitation.",
            "Conception de l’architecture de sécurité OAuth 2.0/OIDC avec Spring Authorization Server : double authentification, JWT, rôles et permissions, contrôles d’autorisation en temps réel, journal d’audit.",
            "Environnements bêta et production avec Docker, OpenTofu, Ansible, GitHub Actions et Cloudflare Tunnel ; contrôles de sécurité bloquants (Semgrep, Trivy, SBOM), supervision et protection (Google Cloud Ops Agent, CrowdSec).",
          ],
        },
        {
          id: "moovtrack",
          name: "MoovTrack, plateforme de suivi de localisation",
          website: "https://moovtrack.com",
          bullets: [
            "Conception et réalisation complètes du produit : étude, design, application Flutter pour Android et iOS, site Next.js, backend Spring Boot et PostgreSQL/PostGIS, infrastructure Google Cloud décrite en code.",
            "Enregistrement des parcours même sans réseau, partage en direct par lien où chacun ne voit que ce qui lui est montré, repères, visites, zones et historique ; en ligne sur moovtrack.com, Google Play et TestFlight.",
          ],
        },
        {
          id: "eselio",
          name: "eSelio, commerce social et paiement protégé",
          website: "https://eselio.com",
          bullets: [
            "Conception du produit : marché, cadre réglementaire, parcours, design, marque et site eselio.com.",
          ],
        },
        {
          id: "advisory",
          name: "Conseil et assistance à maîtrise d’ouvrage",
          bullets: [
            "Pour un cabinet de conseil : étude de faisabilité, choix et supervision du prestataire, spécifications de six modules, architecture, finalisation de la charte graphique.",
          ],
        },
        {
          id: "goldman-products",
          name: "Produits Goldman Yazılım — Elira, CCNews et MyNews",
          website: "https://www.linkedin.com/company/goldman-software-inc",
          bullets: [
            "Conception et livraison d’Elira, plateforme de trading de cryptomonnaies en Spring Boot et Next.js intégrant stratégies planifiées, traitement résilient des ordres, traçabilité des transactions et administration en temps réel.",
            "Modernisation de l’authentification Flutter de CCNews et MyNews, correction des incompatibilités de plateformes, maintien de la conformité des stores et suivi des versions mobiles.",
          ],
        },
      ],
    },
    {
      id: "simulon",
      company: "Simulon",
      location: "À distance",
      website: "https://www.simulon.com",
      role: "Ingénieur logiciel — mission contractuelle",
      startDate: "2025-08",
      endDate: "2026-01",
      summary:
        "Intervention sur les applications Flutter mobile, web et desktop de Simulon dédiées aux workflows 3D temps réel et aux effets visuels.",
      bullets: [
        "Refonte des flux d’assets et de publications vers des services REST avec Riverpod, cache local Isar, pagination infinie et synchronisation en temps réel (SSE).",
        "Optimisation des performances Flutter/Unity, synchronisation des envois et des traitements cloud, versions web et desktop, diagnostic de l’intégration Blender.",
      ],
    },
    {
      id: "zalisoft",
      company: "Zalisoft",
      location: "Istanbul, Turquie",
      website: "https://www.zalisoft.com",
      role: "Développeur, puis responsable technique",
      startDate: "2021-09",
      endDate: "2024-09",
      summary:
        "Du développement Flutter et React à la responsabilité technique de produits e-commerce, d’actualités, de fintech et d’immobilier, de l’interface au backend et jusqu’à la relation avec les clients.",
      bullets: [
        "Architecture et livraisons avec Next.js, React et Flutter : gestion d’état, authentification, internationalisation, revue de code et coordination des tâches.",
        "Anneler Satıyor (e-commerce) : parcours de paiement web, du panier au 3-D Secure et au suivi de commande, et refonte de la gestion d’état de l’application Flutter avec BLoC.",
        "MyNews et CCNews (actualités) : extraction et traduction d’articles dans plus de 100 langues, avec lecture audio.",
        "Yeniha.tr et E-lira : architecture du frontend, commande et paiement sécurisé, outils d’administration, référencement.",
        "Refonte du site institutionnel de Zalisoft, contribuant à une hausse de visibilité pouvant atteindre 50 %.",
      ],
    },
    {
      id: "freelance",
      company: "Freelance",
      location: "À distance",
      role: "Développeur Android indépendant",
      startDate: "2020-08",
      endDate: "2021-09",
      summary: "Premières missions de développement, menées en parallèle des études.",
    },
  ],
  education: [
    {
      id: "firat",
      school: "Université Fırat",
      location: "Elazığ, Turquie",
      detail: "Génie logiciel, première année",
      startYear: 2020,
      endYear: 2021,
    },
    {
      id: "aube-nouvelle",
      school: "Université Aube Nouvelle",
      location: "Ouagadougou, Burkina Faso",
      detail: "Génie logiciel, première année",
      startYear: 2019,
      endYear: 2020,
    },
    {
      id: "prytanee",
      school: "Prytanée militaire du Kadiogo",
      location: "Burkina Faso",
      detail: "Élève du PMK au Collège militaire Eyadéma (Togo) : bac F2 Électronique, mention Bien",
      startYear: 2012,
      endYear: 2019,
    },
  ],
  projects: [
    {
      id: "flutter-template",
      name: "Template d’application mobile Flutter",
      website: "https://github.com/ouedyan/flutter-mobile-app-template",
      startYear: 2022,
      endYear: 2025,
      description:
        "Socle Flutter open source prêt pour la production : Riverpod, GoRouter, thèmes typés, génération de code.",
    },
    {
      id: "nextjs-template",
      name: "Template Next.js",
      website: "https://github.com/ouedyan/nextjs-template",
      startYear: 2022,
      endYear: 2024,
      description:
        "Socle Next.js open source : App Router, React Server Components, TypeScript.",
    },
  ],
  skillGroups: [
    {
      id: "frontend-mobile",
      name: "Frontend et mobile",
      skills: [
        "TypeScript",
        "React",
        "Next.js",
        "Flutter",
        "Dart",
        "Tailwind CSS",
        "Riverpod",
        "BLoC",
        "SurveyJS",
      ],
    },
    {
      id: "backend-security",
      name: "Backend et sécurité",
      skills: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "OAuth 2.0 / OIDC",
        "JWT",
        "API REST",
        "PostgreSQL",
        "SSE",
      ],
    },
    {
      id: "cloud-platform",
      name: "Cloud et plateforme",
      skills: [
        "Google Cloud Platform",
        "Docker",
        "Nginx",
        "OpenTofu / Terraform",
        "Ansible",
        "GitHub Actions",
        "Cloudflare",
      ],
    },
    {
      id: "quality-operations",
      name: "Qualité et opérations",
      skills: [
        "Vitest",
        "Playwright",
        "Testcontainers",
        "Storybook",
        "Semgrep",
        "Trivy",
        "SBOM",
        "Logs structurés",
      ],
    },
  ],
  languages: [
    { id: "fr", name: "Français", level: "Courant" },
    { id: "en", name: "Anglais", level: "Professionnel" },
    { id: "tr", name: "Turc", level: "Conversationnel" },
  ],
} satisfies ResumeContent;
