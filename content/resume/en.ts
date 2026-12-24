import type { ResumeContent } from "./types";

export const englishResume = {
  locale: "en",
  seo: {
    description:
      "Senior full-stack and platform engineer specializing in Flutter, Spring Boot security, Next.js, Google Cloud, and production delivery.",
  },
  sections: {
    workExperience: "Work Experience",
    education: "Education",
    openSource: "Selected Open Source",
    technicalSkills: "Technical Skills",
    languages: "Languages",
  },
  actions: {
    downloadPdf: "Download PDF resume",
    switchLanguage: "Change resume language",
  },
  labels: {
    present: "Present",
  },
  profile: {
    name: "Yan OUEDRAOGO",
    headline: "Senior Full-Stack & Platform Engineer",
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
      "Senior software engineer and founder of SELINEXT, with more than six years of experience building web and mobile products, secure backends, and cloud platforms, from research to operations. Recent work includes a training and evaluation platform for a banking group, MoovTrack (location tracking platform on the web, Android, and iOS), and contracts with teams in Türkiye and South Africa, with particular attention to security, performance, and reliability.",
    currentRole: "Founder & Principal Software Engineer",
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
      role: "Founder & Principal Software Engineer",
      startDate: "2024-09",
      endDate: null,
      summary:
        "Founded and runs an engineering, consulting, and digital products company: platforms built for clients, its own products, and project-owner advisory work.",
      projects: [
        {
          id: "coris-sic",
          name: "Coris SIC training and evaluation platform",
          bullets: [
            "Lead end-to-end engineering across Next.js, React, Spring Boot, Java, PostgreSQL, Nginx, and Google Cloud Platform, through production and operations.",
            "Designed the OAuth 2.0/OIDC security architecture with Spring Authorization Server: two-factor authentication, JWT, roles and permissions, live authorization checks, and an audit journal.",
            "Built beta and production environments with Docker, OpenTofu, Ansible, GitHub Actions, and Cloudflare Tunnel, with blocking security gates (Semgrep, Trivy, SBOM), monitoring, and protection (Google Cloud Ops Agent, CrowdSec).",
          ],
        },
        {
          id: "moovtrack",
          name: "MoovTrack, location tracking platform",
          website: "https://moovtrack.com",
          bullets: [
            "Designed and built the whole product: research, design, Flutter app for Android and iOS, Next.js web app, Spring Boot and PostgreSQL/PostGIS backend, and Google Cloud infrastructure as code.",
            "Records routes even without a network and shares them live by link, each viewer seeing only what they are given; markers, visits, zones, and history. Live on moovtrack.com, Google Play, and TestFlight.",
          ],
        },
        {
          id: "eselio",
          name: "eSelio, social commerce and protected payment",
          website: "https://eselio.com",
          bullets: [
            "Product design: market and regulatory research, user journeys, interface design, brand, and presentation website.",
          ],
        },
        {
          id: "advisory",
          name: "Consulting and project-owner advisory",
          bullets: [
            "For a consulting firm: feasibility study, vendor selection and supervision, specifications for six modules, architecture, and completion of the brand guidelines.",
          ],
        },
        {
          id: "goldman-products",
          name: "Goldman Yazılım products — Elira, CCNews, and MyNews",
          website: "https://www.linkedin.com/company/goldman-software-inc",
          bullets: [
            "Designed and delivered Elira, a Spring Boot and Next.js cryptocurrency trading platform with scheduled strategies, resilient order processing, transaction logging, and real-time administration.",
            "Modernized the CCNews and MyNews Flutter authentication flow, resolved platform compatibility issues, maintained store compliance, and managed ongoing mobile releases.",
          ],
        },
      ],
    },
    {
      id: "simulon",
      company: "Simulon",
      location: "Remote",
      website: "https://www.simulon.com",
      role: "Contract Software Engineer",
      startDate: "2025-08",
      endDate: "2026-01",
      summary:
        "Contributed across Simulon's Flutter mobile, web, and desktop products for real-time 3D and visual-effects workflows.",
      bullets: [
        "Moved asset and publication feeds to REST services with Riverpod, local Isar caching, infinite pagination, and real-time synchronization (SSE).",
        "Optimized Flutter/Unity performance; built synchronization for uploads and cloud jobs, web and desktop support, and Blender integration debugging.",
      ],
    },
    {
      id: "zalisoft",
      company: "Zalisoft",
      location: "Istanbul, Türkiye",
      website: "https://www.zalisoft.com",
      role: "Developer, then Technical Lead",
      startDate: "2021-09",
      endDate: "2024-09",
      summary:
        "Progressed from Flutter and React development to technical leadership of e-commerce, news, fintech, and real-estate products, from interface to backend and client relations.",
      bullets: [
        "Led architecture and delivery with Next.js, React, and Flutter: state management, authentication, internationalization, code review, and task coordination.",
        "Anneler Satıyor (e-commerce): web payment flow from basket through 3-D Secure to order tracking, and Flutter state management re-architected with BLoC.",
        "MyNews and CCNews (news): article extraction and translation in 100+ languages, with audio reading.",
        "Yeniha.tr and E-lira: frontend architecture, ordering and secure payment, administration tools, SEO.",
        "Renewed Zalisoft's corporate website, contributing to an increase of up to 50% in visibility.",
      ],
    },
    {
      id: "freelance",
      company: "Freelance",
      location: "Remote",
      role: "Independent Android Developer",
      startDate: "2020-08",
      endDate: "2021-09",
      summary: "First development contracts, carried out alongside university studies.",
    },
  ],
  education: [
    {
      id: "firat",
      school: "Fırat University",
      location: "Elazığ, Türkiye",
      detail: "Software engineering, first year",
      startYear: 2020,
      endYear: 2021,
    },
    {
      id: "aube-nouvelle",
      school: "Université Aube Nouvelle",
      location: "Ouagadougou, Burkina Faso",
      detail: "Software engineering, first year",
      startYear: 2019,
      endYear: 2020,
    },
    {
      id: "prytanee",
      school: "Prytanée militaire du Kadiogo",
      location: "Burkina Faso",
      detail: "PMK student at Collège militaire Eyadéma (Togo): baccalauréat in Electronics, with honours",
      startYear: 2012,
      endYear: 2019,
    },
  ],
  projects: [
    {
      id: "flutter-template",
      name: "Flutter Mobile App Template",
      website: "https://github.com/ouedyan/flutter-mobile-app-template",
      startYear: 2022,
      endYear: 2025,
      description:
        "Open-source, production-ready Flutter starter: Riverpod, GoRouter, type-safe theming, code generation.",
    },
    {
      id: "nextjs-template",
      name: "Next.js Template",
      website: "https://github.com/ouedyan/nextjs-template",
      startYear: 2022,
      endYear: 2024,
      description:
        "Open-source Next.js starter: App Router, React Server Components, TypeScript.",
    },
  ],
  skillGroups: [
    {
      id: "frontend-mobile",
      name: "Frontend & Mobile",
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
      name: "Backend & Security",
      skills: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "OAuth 2.0 / OIDC",
        "JWT",
        "REST APIs",
        "PostgreSQL",
        "SSE",
      ],
    },
    {
      id: "cloud-platform",
      name: "Cloud & Platform",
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
      name: "Quality & Operations",
      skills: [
        "Vitest",
        "Playwright",
        "Testcontainers",
        "Storybook",
        "Semgrep",
        "Trivy",
        "SBOM",
        "Structured logging",
      ],
    },
  ],
  languages: [
    { id: "fr", name: "French", level: "Fluent" },
    { id: "en", name: "English", level: "Professional" },
    { id: "tr", name: "Turkish", level: "Conversational" },
  ],
} satisfies ResumeContent;
