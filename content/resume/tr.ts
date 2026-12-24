import type { ResumeContent } from "./types";

export const turkishResume = {
  locale: "tr",
  seo: {
    description:
      "Flutter, Spring Boot güvenliği, Next.js, Google Cloud ve üretim sistemlerinde uzman kıdemli full-stack ve platform mühendisi.",
  },
  sections: {
    workExperience: "İş Deneyimi",
    education: "Eğitim",
    openSource: "Seçilmiş Açık Kaynak Projeleri",
    technicalSkills: "Teknik Yetkinlikler",
    languages: "Diller",
  },
  actions: {
    downloadPdf: "PDF özgeçmişi indir",
    switchLanguage: "Özgeçmiş dilini değiştir",
  },
  labels: {
    present: "Halen",
  },
  profile: {
    name: "Yan OUEDRAOGO",
    headline: "Kıdemli Full-Stack ve Platform Mühendisi",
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
      "Web ve mobil ürünler, güvenli backend sistemleri ve bulut platformları geliştirmede altı yılı aşkın deneyime sahip kıdemli yazılım mühendisi; SELINEXT’in kurucusu. Son çalışmaları arasında bir bankacılık grubu için eğitim ve değerlendirme platformu, MoovTrack (web, Android ve iOS’ta konum takip platformu) ile Türkiye ve Güney Afrika’daki ekiplerle yürütülen projeler yer alıyor. Güvenlik, performans ve güvenilirliğe özel önem veriyor.",
    currentRole: "Kurucu ve Baş Yazılım Mühendisi",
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
      role: "Kurucu ve Baş Yazılım Mühendisi",
      startDate: "2024-09",
      endDate: null,
      summary:
        "Müşteriler için platformlar geliştiren, kendi ürünlerini tasarlayan ve proje sahiplerine danışmanlık veren bir mühendislik şirketi kurdu ve yönetiyor.",
      projects: [
        {
          id: "coris-sic",
          name: "Coris SIC eğitim ve değerlendirme platformu",
          bullets: [
            "Next.js, React, Spring Boot, Java, PostgreSQL, Nginx ve Google Cloud Platform kullanılan ürünün, üretime alma ve işletme dahil, uçtan uca mühendislik sorumluluğunu üstlendi.",
            "Spring Authorization Server ile OAuth 2.0/OIDC güvenlik mimarisini tasarladı: iki aşamalı doğrulama, JWT, roller ve izinler, canlı yetkilendirme kontrolleri ve denetim günlüğü.",
            "Docker, OpenTofu, Ansible, GitHub Actions ve Cloudflare Tunnel ile beta ve üretim ortamlarını kurdu; engelleyici güvenlik kontrolleri (Semgrep, Trivy, SBOM), izleme ve koruma (Google Cloud Ops Agent, CrowdSec) ekledi.",
          ],
        },
        {
          id: "moovtrack",
          name: "MoovTrack, konum takip platformu",
          website: "https://moovtrack.com",
          bullets: [
            "Ürünün tamamını tasarlayıp geliştirdi: araştırma, tasarım, Android ve iOS için Flutter uygulaması, Next.js web uygulaması, Spring Boot ve PostgreSQL/PostGIS backend, kod olarak tanımlanmış Google Cloud altyapısı.",
            "Ağ olmadan da rota kaydı, her izleyicinin yalnızca kendisine gösterileni gördüğü bağlantıyla canlı paylaşım, işaretler, ziyaretler, bölgeler ve geçmiş; moovtrack.com, Google Play ve TestFlight’ta yayında.",
          ],
        },
        {
          id: "eselio",
          name: "eSelio, sosyal ticaret ve korumalı ödeme",
          website: "https://eselio.com",
          bullets: [
            "Ürün tasarımı: pazar ve mevzuat araştırması, kullanıcı akışları, arayüz tasarımı, marka ve tanıtım sitesi.",
          ],
        },
        {
          id: "advisory",
          name: "Danışmanlık ve proje sahibi desteği",
          bullets: [
            "Bir danışmanlık firması için: fizibilite çalışması, yüklenici seçimi ve denetimi, altı modülün şartnamesi, mimari ve kurumsal kimliğin tamamlanması.",
          ],
        },
        {
          id: "goldman-products",
          name: "Goldman Yazılım ürünleri — Elira, CCNews ve MyNews",
          website: "https://www.linkedin.com/company/goldman-software-inc",
          bullets: [
            "Zamanlanmış stratejiler, dayanıklı emir işleme, işlem kayıtları ve gerçek zamanlı yönetim özelliklerine sahip Spring Boot ve Next.js tabanlı Elira kripto para işlem platformunu tasarlayıp teslim etti.",
            "CCNews ve MyNews’in Flutter kimlik doğrulama akışını yeniledi; platform uyumluluk sorunlarını giderdi, mağaza kurallarına uyumu sürdürdü ve mobil sürümleri yönetti.",
          ],
        },
      ],
    },
    {
      id: "simulon",
      company: "Simulon",
      location: "Uzaktan",
      website: "https://www.simulon.com",
      role: "Sözleşmeli Yazılım Mühendisi",
      startDate: "2025-08",
      endDate: "2026-01",
      summary:
        "Simulon’un gerçek zamanlı 3D ve görsel efekt iş akışlarını destekleyen Flutter mobil, web ve masaüstü ürünlerinde görev aldı.",
      bullets: [
        "Varlık ve yayın akışlarını Riverpod, yerel Isar önbelleği, sonsuz sayfalama ve gerçek zamanlı senkronizasyon (SSE) kullanan REST servislerine taşıdı.",
        "Flutter/Unity performansını iyileştirdi; yükleme ve bulut işleri senkronizasyonu, web ve masaüstü desteği ile Blender entegrasyonu üzerinde çalıştı.",
      ],
    },
    {
      id: "zalisoft",
      company: "Zalisoft",
      location: "İstanbul, Türkiye",
      website: "https://www.zalisoft.com",
      role: "Geliştirici, ardından Teknik Lider",
      startDate: "2021-09",
      endDate: "2024-09",
      summary:
        "Flutter ve React geliştirmeden; e-ticaret, haber, fintech ve gayrimenkul ürünlerinin arayüzden backend’e ve müşteri ilişkilerine uzanan teknik liderliğine ilerledi.",
      bullets: [
        "Next.js, React ve Flutter projelerinde mimariye ve teslim süreçlerine liderlik etti: durum yönetimi, kimlik doğrulama, uluslararasılaştırma, kod inceleme ve görev koordinasyonu.",
        "Anneler Satıyor (e-ticaret): sepetten 3-D Secure ve sipariş takibine uzanan web ödeme akışı; Flutter uygulamasında BLoC ile yenilenen durum yönetimi.",
        "MyNews ve CCNews (haber): 100’den fazla dilde makale çıkarma ve çeviri, sesli okuma.",
        "Yeniha.tr ve E-lira: frontend mimarisi, sipariş ve güvenli ödeme, yönetim araçları, SEO.",
        "Zalisoft kurumsal sitesini yenileyerek görünürlükte %50’ye varan artışa katkı sağladı.",
      ],
    },
    {
      id: "freelance",
      company: "Freelance",
      location: "Uzaktan",
      role: "Bağımsız Android Geliştiricisi",
      startDate: "2020-08",
      endDate: "2021-09",
      summary: "Üniversite öğrenimiyle birlikte yürütülen ilk geliştirme projeleri.",
    },
  ],
  education: [
    {
      id: "firat",
      school: "Fırat Üniversitesi",
      location: "Elazığ, Türkiye",
      detail: "Yazılım mühendisliği, birinci sınıf",
      startYear: 2020,
      endYear: 2021,
    },
    {
      id: "aube-nouvelle",
      school: "Université Aube Nouvelle",
      location: "Ouagadougou, Burkina Faso",
      detail: "Yazılım mühendisliği, birinci sınıf",
      startYear: 2019,
      endYear: 2020,
    },
    {
      id: "prytanee",
      school: "Prytanée militaire du Kadiogo",
      location: "Burkina Faso",
      detail: "PMK öğrencisi olarak Collège militaire Eyadéma, Togo: Elektronik lise diploması (F2), “Bien” derecesi",
      startYear: 2012,
      endYear: 2019,
    },
  ],
  projects: [
    {
      id: "flutter-template",
      name: "Flutter Mobil Uygulama Şablonu",
      website: "https://github.com/ouedyan/flutter-mobile-app-template",
      startYear: 2022,
      endYear: 2025,
      description:
        "Üretime hazır açık kaynak Flutter başlangıç projesi: Riverpod, GoRouter, tip güvenli tema, kod üretimi.",
    },
    {
      id: "nextjs-template",
      name: "Next.js Şablonu",
      website: "https://github.com/ouedyan/nextjs-template",
      startYear: 2022,
      endYear: 2024,
      description:
        "Açık kaynak Next.js başlangıç projesi: App Router, React Server Components, TypeScript.",
    },
  ],
  skillGroups: [
    {
      id: "frontend-mobile",
      name: "Frontend ve Mobil",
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
      name: "Backend ve Güvenlik",
      skills: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "OAuth 2.0 / OIDC",
        "JWT",
        "REST API’leri",
        "PostgreSQL",
        "SSE",
      ],
    },
    {
      id: "cloud-platform",
      name: "Bulut ve Platform",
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
      name: "Kalite ve Operasyon",
      skills: [
        "Vitest",
        "Playwright",
        "Testcontainers",
        "Storybook",
        "Semgrep",
        "Trivy",
        "SBOM",
        "Yapılandırılmış loglama",
      ],
    },
  ],
  languages: [
    { id: "fr", name: "Fransızca", level: "Akıcı" },
    { id: "en", name: "İngilizce", level: "Profesyonel" },
    { id: "tr", name: "Türkçe", level: "Konuşma düzeyi" },
  ],
} satisfies ResumeContent;
