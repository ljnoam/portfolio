export interface LocalizedString {
  fr: string;
  en: string;
}

export type ProjectCategory = "all" | "3geeks" | "mobile" | "web" | "academic";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  domainLabel: string;
  subtitle: LocalizedString;
  description: LocalizedString;
  facts: { fr: string[]; en: string[] };
  category: Exclude<ProjectCategory, "all">;
  statusLabel: LocalizedString;
  year: string;
  stack: string[];
  liveUrl?: string;
  appStoreUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface TimelineItem {
  id: string;
  period: LocalizedString;
  title: LocalizedString;
  organization: string;
  location: LocalizedString;
  description: LocalizedString;
  tags: string[];
  category: "work" | "education";
  current?: boolean;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  code: string;
}

export interface InfraNodeItem {
  id: string;
  name: string;
  role: LocalizedString;
  detail: LocalizedString;
}

export interface HeroDossierTab {
  id: string;
  index: string;
  label: LocalizedString;
  title: LocalizedString;
  summary: LocalizedString;
  rows: { label: LocalizedString; value: LocalizedString }[];
}

export const UI_COPY = {
  nav: {
    projects: { fr: "Projets", en: "Projects" },
    studio: { fr: "3GEEKS", en: "3GEEKS" },
    timeline: { fr: "Parcours", en: "Journey" },
    skills: { fr: "Compétences", en: "Skills" },
    contact: { fr: "Contact", en: "Contact" },
  },
  hero: {
    headline: {
      fr: "Noam Leclapart-Jublot",
      en: "Noam Leclapart-Jublot",
    },
    roleLine: {
      fr: "Développeur Backend, IA générative & Mobile. Apprenti ingénieur Big Data & Machine Learning à l'EFREI Paris, chez Thales LAS France, et co-fondateur de 3GEEKS.",
      en: "Backend, Generative AI & Mobile Developer. Big Data & Machine Learning engineering apprentice at EFREI Paris (Thales LAS France), and co-founder of 3GEEKS.",
    },
    ctaProjects: { fr: "Voir les réalisations", en: "See shipped work" },
    ctaAgency: { fr: "Site 3geeks.fr", en: "Visit 3geeks.fr" },
    ctaCv: { fr: "Télécharger le CV", en: "Download CV" },
  },
  dossierTabs: [
    {
      id: "engineering",
      index: "01",
      label: { fr: "Ingénierie & Alternance", en: "Engineering & Work" },
      title: { fr: "EFREI Paris & Thales LAS France", en: "EFREI Paris & Thales LAS France" },
      summary: {
        fr: "Diplômé du Bachelor Data & IA à l'ECE Paris (2026), je poursuis en cycle ingénieur Big Data & Machine Learning à l'EFREI Paris tout en continuant ma deuxième année d'alternance chez Thales.",
        en: "Graduated with a Bachelor in Data & AI from ECE Paris (2026), now in the Big Data & Machine Learning engineering program at EFREI Paris alongside my second year at Thales.",
      },
      rows: [
        {
          label: { fr: "École actuelle", en: "Current degree" },
          value: { fr: "EFREI Paris (2026 - 2029)", en: "EFREI Paris (2026 - 2029)" },
        },
        {
          label: { fr: "Entreprise", en: "Apprenticeship" },
          value: { fr: "Thales LAS France (2 ans)", en: "Thales LAS France (2 yrs)" },
        },
        {
          label: { fr: "Diplôme acquis", en: "Previous degree" },
          value: { fr: "Bachelor Data & IA, ECE Paris", en: "B.Sc. Data & AI, ECE Paris" },
        },
      ],
    },
    {
      id: "company",
      index: "02",
      label: { fr: "3GEEKS (SAS)", en: "3GEEKS (SAS)" },
      title: { fr: "Co-fondateur & Président", en: "Co-founder & President" },
      summary: {
        fr: "Agence de développement web et mobile créée en juin 2026. Relation client, cadrage technique, développement backend, gestion administrative et hébergement auto-géré.",
        en: "Web and mobile development agency founded in June 2026. Client scoping, backend engineering, company operations, and self-hosted production servers.",
      },
      rows: [
        {
          label: { fr: "SaaS en ligne", en: "Live SaaS" },
          value: { fr: "Express Divorce USA (50 États)", en: "Express Divorce USA (50 States)" },
        },
        {
          label: { fr: "Mobile natif", en: "Native mobile" },
          value: { fr: "Souvenia & Two sur App Store", en: "Souvenia & Two on App Store" },
        },
        {
          label: { fr: "Infrastructure", en: "Infrastructure" },
          value: { fr: "Ubuntu, Coolify, Forgejo, Cloudflare", en: "Ubuntu, Coolify, Forgejo, Cloudflare" },
        },
      ],
    },
    {
      id: "profile",
      index: "03",
      label: { fr: "Profil & Langues", en: "Background & Languages" },
      title: { fr: "Parcours international", en: "International background" },
      summary: {
        fr: "Plus de 7 ans vécus à l'étranger, US High School Dual Diploma obtenu en 2023, certifications AWS Cloud & Machine Learning, et pratique de l'impression 3D sur mesure.",
        en: "Over 7 years spent living abroad, US High School Dual Diploma (2023), AWS Cloud & Machine Learning certifications, and custom 3D printing projects.",
      },
      rows: [
        {
          label: { fr: "Langues", en: "Languages" },
          value: { fr: "Français (natif), Anglais (C1), Allemand (B1)", en: "French (native), English (C1), German (B1)" },
        },
        {
          label: { fr: "Certifications", en: "Certifications" },
          value: { fr: "AWS Cloud Practitioner & ML Foundations", en: "AWS Cloud Practitioner & ML Foundations" },
        },
        {
          label: { fr: "Atelier", en: "Hardware" },
          value: { fr: "Impression 3D de pièces personnalisées", en: "Custom 3D-printed parts" },
        },
      ],
    },
  ] satisfies HeroDossierTab[],
  projects: {
    eyebrow: { fr: "Projets en production", en: "Shipped products" },
    title: { fr: "Produits publiés et projets clients", en: "Live apps, SaaS and client work" },
    subtitle: {
      fr: "Sélection des applications publiées sur l'App Store, plateformes SaaS et réalisations web développées chez 3GEEKS ou en projet personnel.",
      en: "Published App Store applications, SaaS platforms, and web builds created at 3GEEKS or as independent projects.",
    },
    filters: [
      { key: "all" as ProjectCategory, label: { fr: "Tout", en: "All" } },
      { key: "3geeks" as ProjectCategory, label: { fr: "3GEEKS", en: "3GEEKS" } },
      { key: "mobile" as ProjectCategory, label: { fr: "Mobile", en: "Mobile" } },
      { key: "web" as ProjectCategory, label: { fr: "Web & Audio", en: "Web & Audio" } },
      { key: "academic" as ProjectCategory, label: { fr: "Académique", en: "Academic" } },
    ],
    featuredLabel: { fr: "Projets principaux", en: "Featured work" },
    archiveLabel: { fr: "Autres réalisations", en: "Additional builds" },
    emptyFilter: {
      fr: "Aucun projet dans cette catégorie pour le moment.",
      en: "No projects match this filter yet.",
    },
    visitLive: { fr: "Ouvrir le site", en: "Open live site" },
    viewAppStore: { fr: "Voir sur l'App Store", en: "View on App Store" },
    viewGithub: { fr: "Code sur GitHub", en: "View on GitHub" },
    openDetails: { fr: "Fiche détaillée", en: "Project details" },
    factsLabel: { fr: "Ce qui a été livré", en: "What was shipped" },
    stackLabel: { fr: "Technologies", en: "Stack" },
    more3geeks: {
      fr: "Toutes les réalisations sur 3geeks.fr/realisations",
      en: "Full showcase on 3geeks.fr/realisations",
    },
  },
  studio: {
    eyebrow: { fr: "Entreprise · SAS fondée en juin 2026", en: "Company · SAS founded June 2026" },
    title: { fr: "3GEEKS, agence web et mobile", en: "3GEEKS, web and mobile studio" },
    body: {
      fr: "Co-fondateur et président de 3GEEKS. Je gère la relation client, le cadrage technique, le développement backend et la gestion administrative, ainsi que notre infrastructure auto-hébergée pour déployer nos projets clients, POC et outils internes.",
      en: "Co-founder and president at 3GEEKS. I handle client scoping, backend engineering, operations, and our self-hosted infrastructure for client projects, proofs of concept, and internal tools.",
    },
    infraTitle: { fr: "Architecture auto-hébergée", en: "Self-hosted stack" },
    infraHint: {
      fr: "Sélectionnez un composant pour voir son rôle en production.",
      en: "Select a node to inspect its role in production.",
    },
    cta: { fr: "Découvrir 3geeks.fr", en: "Visit 3geeks.fr" },
  },
  timeline: {
    eyebrow: { fr: "Parcours", en: "Experience & Education" },
    title: { fr: "Expériences et formation", en: "Work and studies" },
    subtitle: {
      fr: "Cliquez sur une ligne pour afficher le détail du poste ou du cursus.",
      en: "Select any entry to expand role or curriculum details.",
    },
    filters: [
      { key: "all" as const, label: { fr: "Tout", en: "All" } },
      { key: "work" as const, label: { fr: "Expériences", en: "Work" } },
      { key: "education" as const, label: { fr: "Formation", en: "Education" } },
    ],
    presentBadge: { fr: "Actuel", en: "Current" },
  },
  skills: {
    eyebrow: { fr: "Compétences techniques", en: "Technical profile" },
    title: { fr: "Outils, langages et certifications", en: "Stack, tools and credentials" },
    certsTitle: { fr: "Certifications", en: "Certifications" },
    langsTitle: { fr: "Langues et centres d'intérêt", en: "Languages and interests" },
    langsItems: [
      { label: { fr: "Français", en: "French" }, value: { fr: "Natif", en: "Native" } },
      {
        label: { fr: "Anglais", en: "English" },
        value: { fr: "Courant (C1, US High School Dual Diploma)", en: "Fluent (C1, US High School Dual Diploma)" },
      },
      { label: { fr: "Allemand", en: "German" }, value: { fr: "Intermédiaire (B1)", en: "Intermediate (B1)" } },
      {
        label: { fr: "Centres d'intérêt", en: "Interests" },
        value: {
          fr: "Impression 3D de pièces personnalisées, voyages (7+ ans vécus à l'étranger)",
          en: "Custom 3D printing, travel and cultural immersion (7+ yrs lived abroad)",
        },
      },
    ],
  },
  contact: {
    eyebrow: { fr: "Contact", en: "Contact" },
    title: { fr: "Échanger sur un projet ou un poste", en: "Start a conversation" },
    subtitle: {
      fr: "Disponible par email, sur LinkedIn, GitHub ou directement via 3GEEKS.",
      en: "Reach out by email, LinkedIn, GitHub, or through 3GEEKS.",
    },
    emailBtn: { fr: "Envoyer un email", en: "Send an email" },
    copyBtn: { fr: "Copier ljnoam@gmail.com", en: "Copy ljnoam@gmail.com" },
    copiedBtn: { fr: "Adresse copiée", en: "Address copied" },
    cvBtn: { fr: "Télécharger le CV (PDF)", en: "Download Resume (PDF)" },
  },
  footer: {
    tagline: {
      fr: "Noam Leclapart-Jublot, Développeur Backend, IA générative & Mobile, Co-fondateur 3GEEKS.",
      en: "Noam Leclapart-Jublot, Backend, GenAI & Mobile Developer, Co-founder at 3GEEKS.",
    },
    easterHint: {
      fr: "Terminal caché (⌘K ou `)",
      en: "Hidden shell (⌘K or `)",
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "express-divorce",
    index: "01",
    title: "Express Divorce USA",
    domainLabel: "expressdivorceusa.co",
    subtitle: {
      fr: "Plateforme SaaS juridique aux États-Unis",
      en: "Automated US legal document SaaS",
    },
    description: {
      fr: "Génération et envoi automatiques des documents nécessaires à un divorce à l'amiable aux États-Unis, prêts à être déposés au tribunal (Court Approved). Disponible dans les 50 États, avec plusieurs centaines de familles accompagnées.",
      en: "Automated generation and filing delivery of uncontested divorce paperwork across the United States, ready for court submission (Court Approved). Available across all 50 states, helping several hundred families.",
    },
    facts: {
      fr: [
        "Couverture des 50 États américains",
        "Plusieurs centaines de familles accompagnées",
        "Frontend React / TypeScript et API backend FastAPI en Python",
      ],
      en: [
        "Available in all 50 US states",
        "Several hundred families assisted",
        "React / TypeScript frontend paired with Python FastAPI backend",
      ],
    },
    category: "3geeks",
    statusLabel: { fr: "3GEEKS · SaaS", en: "3GEEKS · SaaS" },
    year: "2026",
    stack: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI"],
    liveUrl: "https://www.expressdivorceusa.co/",
    featured: true,
  },
  {
    id: "souvenia",
    index: "02",
    title: "Souvenia",
    domainLabel: "App Store · iPadOS / iOS",
    subtitle: {
      fr: "Application native iPad, iOS et Android pour la famille",
      en: "Native iPad, iOS and Android family station app",
    },
    description: {
      fr: "Cadre photo familial connecté : les grands-parents installent une tablette en station que la famille gère à distance (photos, messages, audios, agenda, arbre généalogique). Publiée sur l'App Store, Play Store en cours, bêta-test auprès de 4 familles.",
      en: "Connected family frame: grandparents set up a dedicated tablet station managed remotely by relatives (photos, text messages, voice notes, calendar, family tree). Published on the App Store, Play Store in progress, beta tested with 4 families.",
    },
    facts: {
      fr: [
        "Publiée sur l'App Store (iPadOS et iOS), version Play Store en cours",
        "Bêta-test actif auprès de 4 familles",
        "Développée avec Expo et React Native",
      ],
      en: [
        "Published on the App Store (iPadOS & iOS), Play Store underway",
        "Active beta test with 4 families",
        "Built with Expo and React Native",
      ],
    },
    category: "mobile",
    statusLabel: { fr: "3GEEKS · App Store", en: "3GEEKS · App Store" },
    year: "2026",
    stack: ["Expo", "React Native", "TypeScript", "iOS / iPadOS", "Android"],
    appStoreUrl: "https://apps.apple.com/fr/app/souvenia/id6826837517",
    featured: true,
  },
  {
    id: "two",
    index: "03",
    title: "Two",
    domainLabel: "App Store · 5,0/5",
    subtitle: {
      fr: "Application iOS pour couples, notée 5,0/5 sur l'App Store",
      en: "iOS app for couples, rated 5.0/5 on the App Store",
    },
    description: {
      fr: "Projet personnel publié sur l'App Store : frise chronologique de l'histoire du couple, carte des souvenirs, agenda partagé, budget commun et choix de films à deux.",
      en: "Personal project published on the App Store: shared relationship timeline, memory map, shared calendar, joint budget tracker, and two-player movie picker.",
    },
    facts: {
      fr: [
        "Publiée sur l'App Store iOS avec une note de 5,0/5",
        "Frise du couple, carte des souvenirs, agenda, budget et choix de films",
        "Conçue de bout en bout avec Expo et React Native",
      ],
      en: [
        "Live on the iOS App Store with a 5.0/5 rating",
        "Timeline, memory map, calendar, shared budget and movie matcher",
        "Built end-to-end with Expo and React Native",
      ],
    },
    category: "mobile",
    statusLabel: { fr: "App Store · 5,0/5", en: "App Store · 5.0/5" },
    year: "2026",
    stack: ["Expo", "React Native", "TypeScript", "iOS"],
    appStoreUrl: "https://apps.apple.com/fr/app/two/id6758867716",
    featured: true,
  },
  {
    id: "sonorstudio",
    index: "04",
    title: "SonorStudio",
    domainLabel: "sonorstudio.vercel.app",
    subtitle: {
      fr: "Station audio numérique (DAW) dans le navigateur",
      en: "Browser-based Digital Audio Workstation (DAW)",
    },
    description: {
      fr: "Outil de production musicale côté client sans installation : Channel Rack, Piano Roll, Playlist, Mixer, ouverture de projets FL Studio (.flp) et import de kits de batterie par glisser-déposer.",
      en: "Zero-install browser music workstation: Channel Rack, Piano Roll, Playlist, Mixer, FL Studio (.flp) project loading, and drag-and-drop custom drum kits.",
    },
    facts: {
      fr: [
        "Exécution complète dans le navigateur sans compte ni installation",
        "Compatible avec les fichiers projets FL Studio (.flp)",
        "Channel Rack, Piano Roll, Playlist et Mixer intégrés",
      ],
      en: [
        "Runs entirely client-side with zero installation",
        "Supports importing FL Studio (.flp) project files",
        "Includes Channel Rack, Piano Roll, Playlist, and Mixer",
      ],
    },
    category: "web",
    statusLabel: { fr: "3GEEKS · Web Audio", en: "3GEEKS · Web Audio" },
    year: "2026",
    stack: ["React", "TypeScript", "Web Audio API", "Tailwind CSS"],
    liveUrl: "https://sonorstudio.vercel.app/",
    featured: true,
  },
  {
    id: "cabinet-dermato",
    index: "05",
    title: "Cabinet Dr. Amel Jellouli Elloumi",
    domainLabel: "amel-jellouli-elloumi.com",
    subtitle: {
      fr: "Site bilingue d'un cabinet de dermatologie à Tunis",
      en: "Bilingual dermatology clinic website in Tunis",
    },
    description: {
      fr: "Refonte complète du site web pour un cabinet de dermatologie médicale, esthétique et laser à Tunis. Présentation bilingue des actes et informations pratiques pour les patients.",
      en: "Full website redesign for a medical, aesthetic, and laser dermatology practice in Tunis, featuring bilingual service pages and patient information.",
    },
    facts: {
      fr: [
        "Site bilingue réalisé avec React et Tailwind CSS",
        "Livré au sein de l'agence 3GEEKS",
      ],
      en: [
        "Bilingual clinic website built with React and Tailwind CSS",
        "Delivered by 3GEEKS",
      ],
    },
    category: "3geeks",
    statusLabel: { fr: "3GEEKS · Client", en: "3GEEKS · Client" },
    year: "2026",
    stack: ["React", "Tailwind CSS", "i18n"],
    liveUrl: "https://www.amel-jellouli-elloumi.com/",
  },
  {
    id: "3geeks-refontes",
    index: "06",
    title: "Refontes Web 3GEEKS",
    domainLabel: "3geeks.fr/realisations",
    subtitle: {
      fr: "Sites vitrines et e-commerce pour commerces locaux",
      en: "Custom redesigns for local businesses and brands",
    },
    description: {
      fr: "Refontes de sites web réalisées chez 3GEEKS (boulangerie, CBD shop, et autres projets clients), hébergées sur notre infrastructure Ubuntu, Coolify, Forgejo et Cloudflare.",
      en: "Website redesigns delivered at 3GEEKS (artisan bakery, CBD shop, and additional client builds), deployed on our self-hosted Ubuntu, Coolify, Forgejo, and Cloudflare setup.",
    },
    facts: {
      fr: [
        "Conception, développement React / Tailwind et mise en production",
        "Vitrine complète consultable sur 3geeks.fr/realisations",
      ],
      en: [
        "Design, React / Tailwind development, and production hosting",
        "Full portfolio listed at 3geeks.fr/realisations",
      ],
    },
    category: "3geeks",
    statusLabel: { fr: "3GEEKS · Studio", en: "3GEEKS · Studio" },
    year: "2026",
    stack: ["React", "Tailwind CSS", "Coolify", "Cloudflare"],
    liveUrl: "https://3geeks.fr/realisations",
  },
  {
    id: "traveloo-ai",
    index: "07",
    title: "Traveloo AI",
    domainLabel: "client-traveloo.vercel.app",
    subtitle: {
      fr: "Planificateur de voyages par IA (ECE Paris)",
      en: "AI travel itinerary planner (ECE Paris)",
    },
    description: {
      fr: "Projet académique à l'ECE Paris (2025) : propositions personnalisées de vols, hébergements et activités selon les préférences utilisateur et la météo, via les API Booking, Skyscanner, OpenWeather et Gemini.",
      en: "Academic project at ECE Paris (2025): personalized flight, accommodation, and activity suggestions tailored to preferences and weather using Booking, Skyscanner, OpenWeather, and Gemini APIs.",
    },
    facts: {
      fr: [
        "Intégration des API Booking, Skyscanner, OpenWeather et Gemini",
        "Frontend React et backend Python",
      ],
      en: [
        "Integrates Booking, Skyscanner, OpenWeather, and Gemini APIs",
        "React frontend with Python backend",
      ],
    },
    category: "academic",
    statusLabel: { fr: "ECE Paris · 2025", en: "ECE Paris · 2025" },
    year: "2025",
    stack: ["React", "Python", "Gemini", "Skyscanner API", "OpenWeather"],
    liveUrl: "https://client-traveloo.vercel.app/",
    githubUrl: "https://github.com/ljnoam/client_traveloo",
  },
  {
    id: "course-chatbot",
    index: "08",
    title: "Chatbot de recommandation de formations",
    domainLabel: "ECE Paris · NLP",
    subtitle: {
      fr: "Scraper Python OpenClassrooms et chatbot NLP",
      en: "Python OpenClassrooms scraper and NLP chatbot",
    },
    description: {
      fr: "Projet académique à l'ECE Paris (2025) : scraper Python des formations OpenClassrooms couplé à un chatbot NLP de recommandation selon le profil utilisateur.",
      en: "Academic project at ECE Paris (2025): Python scraper of OpenClassrooms courses paired with an NLP chatbot recommending tracks based on user profile.",
    },
    facts: {
      fr: [
        "Collecte automatisée du catalogue de formations en Python",
        "Analyse NLP du profil utilisateur pour cibler les parcours adaptés",
      ],
      en: [
        "Automated Python scraping of the course catalog",
        "NLP matching against user background and learning goals",
      ],
    },
    category: "academic",
    statusLabel: { fr: "ECE Paris · 2025", en: "ECE Paris · 2025" },
    year: "2025",
    stack: ["Python", "NLP", "Web Scraping"],
  },
];

export const INFRA_NODES: InfraNodeItem[] = [
  {
    id: "ubuntu",
    name: "Ubuntu",
    role: { fr: "Serveurs dédiés", en: "Bare-metal hosts" },
    detail: {
      fr: "Socle Linux auto-hébergé pour faire tourner les applications clients, POC et services internes.",
      en: "Self-hosted Linux base running client apps, proofs of concept, and internal services.",
    },
  },
  {
    id: "coolify",
    name: "Coolify",
    role: { fr: "Déploiement PaaS", en: "Self-hosted PaaS" },
    detail: {
      fr: "Orchestration des builds Docker, bases de données et mises en production sans dépendance à un cloud tiers.",
      en: "Manages Docker builds, databases, and production deployments without third-party PaaS lock-in.",
    },
  },
  {
    id: "forgejo",
    name: "Forgejo",
    role: { fr: "Git & CI privé", en: "Private Git & CI" },
    detail: {
      fr: "Hébergement privé des dépôts de code 3GEEKS et automatisation des déploiements continus.",
      en: "Private Git hosting for 3GEEKS repositories and continuous deployment pipelines.",
    },
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    role: { fr: "Tunnels & Edge", en: "Tunnels & Edge" },
    detail: {
      fr: "Exposition sécurisée des services auto-hébergés, DNS et terminaison TLS sans ouvrir de ports entrants.",
      en: "Secure tunnel routing, DNS management, and edge TLS without exposing host ports.",
    },
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "efrei",
    period: { fr: "2026 - 2029", en: "2026 - 2029" },
    title: {
      fr: "Cycle ingénieur en alternance : Spécialisation Big Data & Machine Learning",
      en: "Engineering Master's in apprenticeship: Big Data & Machine Learning",
    },
    organization: "EFREI Paris",
    location: { fr: "Villejuif, France (en alternance chez Thales)", en: "Villejuif, France (apprenticeship at Thales)" },
    description: {
      fr: "Formation d'ingénieur spécialisée en Big Data et Machine Learning, suivie en alternance chez Thales.",
      en: "Engineering degree specializing in Big Data and Machine Learning, completed in apprenticeship at Thales.",
    },
    tags: ["Big Data", "Machine Learning", "Alternance"],
    category: "education",
    current: true,
  },
  {
    id: "3geeks",
    period: { fr: "Juin 2026 - Aujourd'hui", en: "June 2026 - Present" },
    title: {
      fr: "Co-fondateur & Président",
      en: "Co-founder & President",
    },
    organization: "3GEEKS (SAS)",
    location: { fr: "Île-de-France", en: "Paris Region, France" },
    description: {
      fr: "Co-direction d'une agence de développement web et mobile : relation client, cadrage, développement backend, gestion administrative et infrastructure auto-hébergée (Ubuntu, Coolify, Forgejo, Cloudflare).",
      en: "Co-leading a web and mobile development agency: client scoping, backend development, administrative management, and self-hosted infrastructure (Ubuntu, Coolify, Forgejo, Cloudflare).",
    },
    tags: ["Entrepreneuriat", "Backend", "Self-Hosting"],
    category: "work",
    current: true,
  },
  {
    id: "thales",
    period: { fr: "Sept. 2025 - Aujourd'hui (2 ans)", en: "Sept. 2025 - Present (2 yrs)" },
    title: {
      fr: "Apprenti développeur IA générative (GenAI)",
      en: "Generative AI Developer Apprentice",
    },
    organization: "Thales LAS France",
    location: { fr: "Vélizy, France", en: "Vélizy, France" },
    description: {
      fr: "Alternance chez Thales depuis deux ans sur des projets de développement logiciel et d'intelligence artificielle générative.",
      en: "Two years in apprenticeship at Thales working on software engineering and generative AI.",
    },
    tags: ["GenAI", "Software Engineering", "Alternance"],
    category: "work",
    current: true,
  },
  {
    id: "ece",
    period: { fr: "2023 - 2026", en: "2023 - 2026" },
    title: {
      fr: "Bachelor informatique, spécialisation Data & IA (Diplôme obtenu)",
      en: "Bachelor in Computer Science, Data & AI Specialization (Graduated)",
    },
    organization: "ECE Paris",
    location: { fr: "Paris, France", en: "Paris, France" },
    description: {
      fr: "Diplôme obtenu en 2026 avec une 3e année effectuée en alternance chez Thales.",
      en: "Graduated in 2026, completing the third year in apprenticeship at Thales.",
    },
    tags: ["Data & IA", "Diplôme obtenu"],
    category: "education",
  },
  {
    id: "sowarp",
    period: { fr: "2024 (2 mois)", en: "2024 (2 months)" },
    title: {
      fr: "Stagiaire Infrastructure Cloud",
      en: "Cloud Infrastructure Intern",
    },
    organization: "Sowarp",
    location: { fr: "Paris, France", en: "Paris, France" },
    description: {
      fr: "Conception d'une infrastructure cloud de stockage NAS avec travail sur les performances réseau et la sécurité.",
      en: "Designed a cloud NAS storage infrastructure focusing on network performance and security.",
    },
    tags: ["Cloud", "NAS", "Sécurité réseau"],
    category: "work",
  },
  {
    id: "dual-diploma",
    period: { fr: "2019 - 2023", en: "2019 - 2023" },
    title: {
      fr: "US High School Dual Diploma & Baccalauréat",
      en: "US High School Dual Diploma & French Baccalauréat",
    },
    organization: "Dual Diploma",
    location: { fr: "International", en: "International" },
    description: {
      fr: "Double diplôme franco-américain mené en parallèle du lycée, en complément de plus de 7 ans vécus à l'étranger.",
      en: "Franco-American dual diploma alongside high school, building on over 7 years lived abroad.",
    },
    tags: ["Anglais C1", "International"],
    category: "education",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "genai",
    index: "01",
    title: { fr: "IA générative, Data & ML", en: "Generative AI, Data & ML" },
    subtitle: { fr: "LLM, recherche vectorielle & NLP", en: "LLMs, retrieval & NLP" },
    skills: [
      "LLM",
      "LangChain",
      "LangGraph",
      "Agents ReAct",
      "RAG (Qdrant, BM25, Docling)",
      "MCP",
      "Ollama",
      "pandas",
      "TensorFlow",
      "NLP",
      "Web scraping",
    ],
  },
  {
    id: "backend",
    index: "02",
    title: { fr: "Backend & Bases de données", en: "Backend & Databases" },
    subtitle: { fr: "APIs et stockage relationnel / NoSQL", en: "APIs and SQL / NoSQL stores" },
    skills: [
      "Python",
      "FastAPI",
      "API REST",
      "Java",
      "C",
      "PostgreSQL",
      "Supabase",
      "MySQL",
      "SQL",
      "NoSQL",
    ],
  },
  {
    id: "mobile-web",
    index: "03",
    title: { fr: "Mobile & Frontend", en: "Mobile & Frontend" },
    subtitle: { fr: "Applications natives et web", en: "Native mobile and web interfaces" },
    skills: [
      "Expo",
      "React Native",
      "TypeScript",
      "iOS / iPadOS / Android",
      "React",
      "Next.js",
      "Tailwind CSS",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
  {
    id: "infra",
    index: "04",
    title: { fr: "Infrastructure & Déploiement", en: "Infrastructure & Deployment" },
    subtitle: { fr: "Conteneurs, CI/CD & auto-hébergement", en: "Containers, CI/CD & self-hosting" },
    skills: [
      "Docker",
      "Kubernetes (k8s)",
      "YAML",
      "CI/CD",
      "Linux (Ubuntu)",
      "Coolify",
      "Cloudflare",
      "Git (GitHub, GitLab, Forgejo)",
      "AWS (EC2, S3, IAM)",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "AWS Academy Graduate: Machine Learning Foundations",
    issuer: "AWS Academy",
    year: "2026",
    code: "ML",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    code: "CLF",
  },
  {
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "AWS Academy",
    year: "2024",
    code: "CF",
  },
  {
    title: "Python pour les Data Scientists",
    issuer: "DataScientest",
    year: "Certifié",
    code: "DS",
  },
];
