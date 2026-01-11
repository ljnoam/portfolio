import { Section } from "@/components/section";
import { ProjectCard, type Project } from "@/components/project-card";

const projectsData: Project[] = [
  {
    title: "Two",
    description:
      "Application web dédiée aux couples pour faciliter la vie à deux (gestion, communication, agenda). Projet en cours de développement.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    demoLink: "https://nous2.vercel.app/home",
    imageUrl: "/projects/two.png",
    imageHint: "Interface application couple mobile",
  },
  {
    title: "Prospection CRM",
    description:
      "Outil de gestion de fiches contacts optimisé pour la prospection client. Interface type tableau haute performance pour gérer les données.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    githubLink: "https://github.com/ljnoam/prospection",
    demoLink: "https://prospection-xi.vercel.app/",
    imageUrl: "/projects/prospection.png",
    imageHint: "Tableau de bord de gestion de contacts",
  },
  {
    title: "Finance Tracker (PWA)",
    description:
      "Progressive Web App (Mobile First) pour le suivi des finances personnelles.",
    stack: ["PWA", "Next.js", "Mobile First"],
    githubLink: "https://github.com/ljnoam/testv2",
    demoLink: "https://testv2-kappa.vercel.app/",
    imageUrl: "/projects/finance_tracker.png",
    imageHint: "Interface mobile de finances",
  },
  {
    title: "Traveloo AI",
    description:
      "Planificateur de voyage intelligent boosté à l'IA. Génère des plannings complets (vols, hôtels, visites) selon les envies spécifiques de l'utilisateur.",
    stack: ["AI Integration", "Python", "React"],
    githubLink: "https://github.com/ljnoam/client_traveloo",
    demoLink: "https://client-traveloo.vercel.app/",
    imageUrl: "/projects/traveloo_ai.png",
    imageHint: "Carte et itinéraire de voyage",
  },
  {
    title: "TGZ Conciergerie",
    description:
      "Logiciel de facturation mobile-first conçu pour un client. Onboarding guidé par étapes pour générer et transmettre automatiquement les factures.",
    stack: ["Next.js", "UX Design", "Automation"],
    githubLink: "https://github.com/ljnoam/TGZ",
    demoLink: "https://tgz-mocha.vercel.app/",
    imageUrl: "/projects/tgz_conciergerie.png",
    imageHint: "Interface de facturation mobile épurée",
  },
  {
    title: "PromptOptim (Backend)",
    description:
      "Backend pour un optimiseur de prompts. Transforme une demande naturelle en un prompt complexe et structuré, optimisé pour l'IA sélectionnée par l'utilisateur.",
    stack: ["Python", "FastAPI", "NLP"],
    githubLink: "https://github.com/ljnoam/Backend_PFE",
    imageUrl: "/projects/prompt_optim.png",
    imageHint: "Terminal ou schéma d'architecture API",
  },
  {
    title: "Decathlon Scraper",
    description:
      "Script complet d'extraction et d'analyse de données produits du catalogue Decathlon.",
    stack: ["Python", "Selenium", "Data Analysis"],
    githubLink: "https://github.com/ljnoam/decathlon_scraper",
    imageUrl: "/projects/decathlon_scraper.png",
    imageHint: "Code et données structurées",
  },
];

export function ProjectsSection() {
  return (
    <Section id="projects" className="relative group/section">
      <div className="absolute inset-0 bg-primary/5 blur-[120px] -z-10 rounded-full opacity-0 group-hover/section:opacity-50 transition-opacity duration-1000" />
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent bg-[200%_auto] animate-gradient">
          Mes Projets
        </h2>
        <p className="text-muted-foreground max-w-2xl text-lg">
          Une sélection de mes travaux récents, allant du web au machine learning.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
