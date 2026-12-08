import {
  Accessibility,
  Atom,
  CalendarCheck,
  Code,
  CreditCard,
  Globe,
  Lock,
  LucideIcon,
  MonitorSmartphone,
  PencilRuler,
  Puzzle,
  Ruler,
  Smartphone,
  SquareKanban,
  Tablet,
  Users,
} from "lucide-react"

export const CONTACT = {
  email: "scolan.laura@gmail.com",
  linkedin: "https://www.linkedin.com/in/laura-scolan-7768801ab",
  github: "https://github.com/Lolo0611",
  location: "Paris, France",
}

export const ABOUT =
  "Développeuse Front-end spécialisée en React, Next.js et React Native avec une expérience confirmée sur des projets grand public."

export const OWNERSHIP = {
  sentence:
    "Habituée à prendre en charge un projet de l’architecture au développement jusqu’à la mise en production.",
  steps: [
    {
      title: "Architecture",
      detail:
        "Next.js (App et Pages Router) : organisation du repo, site statique, SSG ou SSR, API Nest.js.",
    },
    {
      title: "Développement",
      detail: "Applications web et mobile en React et React Native.",
    },
    {
      title: "Mise en production",
      detail:
        "De la QA à la production, jusqu’à la publication sur les stores.",
    },
  ],
}

export const QUALITIES = [
  "Approche centrée sur l’expérience utilisateur",
  "Capacité d’adaptation",
  "Autonomie et prise d’initiative",
  "Esprit d’équipe",
  "Capacité à encadrer et former",
  "Rigueur et sens du détail",
  "Anglais B2+ (IELTS 6.5/9)",
]

export type Support = "Web" | "Mobile" | "Tablette" | "Borne" | "API"

export type Project = {
  client: string
  title: string
  period: string
  image: string
  description: string
  highlights: string[]
  chips: string[]
  url?: string
  accent: string
  /** Big features, shown in the project sheet. Public information only. */
  features?: { title: string; supports: Support[]; text: string }[]
}

export const PROJECTS: Project[] = [
  {
    client: "Burger King France",
    title: "E-commerce web & mobile",
    period: "2023 – Aujourd’hui",
    image: "/burgerKing.webp",
    description:
      "Refonte de l’application mobile et du site web au sein d’une équipe de 12 personnes.",
    highlights: [
      "Tunnel e-commerce, promotions et compte fidélité",
      "Outil interne pour les équipiers et directeurs en restaurant",
      "Mises en production et soumission sur les stores",
    ],
    chips: ["Next.js", "React", "React Native"],
    url: "https://www.burgerking.fr/",
    accent: "#f5873c",
    features: [
      {
        title: "Commande en ligne",
        supports: ["Web"],
        text: "Choix du restaurant, panier, personnalisation des produits, paiement dont Apple Pay et Google Pay, puis suivi de commande.",
      },
      {
        title: "Application de commande",
        supports: ["Mobile"],
        text: "Click & collect et livraison, connexion avec Apple ou Google, liens directs vers l’application.",
      },
      {
        title: "Fidélité et promotions",
        supports: ["Web", "Mobile"],
        text: "Programme Kingdom (couronnes, blasons, niveaux), coupons et offres événementielles.",
      },
      {
        title: "Opération Ninho",
        supports: ["Web", "Mobile"],
        text: "Un site de jeu-concours lancé de zéro, avec ses deux jeux.",
      },
      {
        title: "King Table",
        supports: ["Web", "Tablette"],
        text: "Le service à table, côté client comme côté restaurant.",
      },
      {
        title: "Accessibilité et SEO",
        supports: ["Web"],
        text: "Chantier RGAA (clavier, alternatives, messages d’état) et référencement.",
      },
      {
        title: "Application restaurant",
        supports: ["Tablette"],
        text: "Outil interne pour les équipes : commandes et suivi des demandes clients.",
      },
    ],
  },
  {
    client: "Unilabs",
    title: "Sites grand public & borne",
    period: "2022 – 2023",
    image: "/unilabs.webp",
    description:
      "Deux sites grand public, dont My-Unilabs.fr, pour les laboratoires du groupe.",
    highlights: [
      "API de paiement en ligne et authentification unique (SSO)",
      "Contenu administré avec le CMS Strapi, environnements Azure",
      "Borne tactile React / Electron : QR codes et impression d’étiquettes",
    ],
    chips: ["Next.js", "Nest.js", "Electron"],
    url: "https://my-unilabs.fr/",
    accent: "#ffa62b",
    features: [
      {
        title: "Site My-Unilabs",
        supports: ["Web"],
        text: "Recherche de laboratoires, fiches détaillées, liste des analyses et référencement, avec un contenu administré dans Strapi.",
      },
      {
        title: "Espace patient",
        supports: ["Web"],
        text: "Compte, gestion des proches et connexion unique (SSO).",
      },
      {
        title: "Paiement en ligne",
        supports: ["Web", "API"],
        text: "Le parcours de paiement et les e-mails de reçu.",
      },
      {
        title: "Prise de rendez-vous",
        supports: ["Web"],
        text: "Les rendez-vous du patient, réunis dans son espace.",
      },
      {
        title: "Borne d’accueil",
        supports: ["Borne"],
        text: "Enregistrement des patients, impression d’étiquettes et clavier virtuel.",
      },
    ],
  },
  {
    client: "Itsu France",
    title: "Site vitrine",
    period: "2023",
    image: "/itsuFrance.webp",
    description:
      "Réalisation d’un site vitrine statique pour les restaurants Itsu en France.",
    highlights: ["Consultation des menus en ligne"],
    chips: ["React", "Next.js"],
    accent: "#ff4fb3",
  },
]

export type Experience = {
  date: string
  title: string
  place: string
  points: { icon: LucideIcon; text: string }[]
  kind: "formation" | "projet" | "next"
  ref: string
  /**
   * Position on the horizontal git graph, in pixels: where the branch leaves
   * main (`from`) and merges back (`to`, omitted while it is still open).
   * Overlapping periods go on opposite sides of main.
   */
  graph: { from: number; to?: number; side: "up" | "down" }
}

export const EXPERIENCES: Experience[] = [
  {
    date: "2015 – 2018",
    kind: "formation",
    ref: "formation/prepa",
    graph: { from: 0, to: 420, side: "up" },
    title: "Classe préparatoire aux grandes écoles",
    place: "Lycée Michel Montaigne",
    points: [
      { icon: Ruler, text: "Rigueur et logique" },
      { icon: Puzzle, text: "Résolution de problèmes" },
      { icon: Atom, text: "Base scientifique solide" },
    ],
  },
  {
    date: "2019 – 2022",
    kind: "formation",
    ref: "formation/ensc",
    graph: { from: 440, to: 1240, side: "down" },
    title: "Ingénieur en cognitique",
    place: "ENSC",
    points: [
      { icon: PencilRuler, text: "Cognitique, ergonomie, UI/UX Design" },
      { icon: Code, text: "Informatique et langages de programmation" },
      { icon: SquareKanban, text: "Gestion de projets, méthodologie agile" },
    ],
  },
  {
    date: "2022",
    kind: "formation",
    ref: "formation/sherbrooke",
    graph: { from: 780, to: 1200, side: "up" },
    title: "Maîtrise en informatique (ERASMUS)",
    place: "Université de Sherbrooke",
    points: [
      { icon: Globe, text: "Applications Internet : React, Node.js, Express" },
      { icon: Accessibility, text: "Accessibilité du web" },
      { icon: Lock, text: "Notions de cryptographie" },
    ],
  },
  {
    date: "2022 – 2023",
    kind: "projet",
    ref: "projet/unilabs",
    graph: { from: 1260, to: 2060, side: "down" },
    title: "Unilabs",
    place: "Enéance",
    points: [
      {
        icon: CalendarCheck,
        text: "2 sites grand public : prise de rdv et vitrine",
      },
      { icon: CreditCard, text: "Système de paiement en ligne" },
      {
        icon: MonitorSmartphone,
        text: "App web sur borne tactile, from scratch",
      },
    ],
  },
  {
    date: "2023",
    kind: "projet",
    ref: "projet/itsu",
    graph: { from: 1580, to: 2000, side: "up" },
    title: "Itsu",
    place: "Enéance",
    points: [
      { icon: Globe, text: "Site vitrine des restaurants Itsu en France" },
    ],
  },
  {
    date: "2023 – Aujourd’hui",
    kind: "projet",
    ref: "projet/burger-king",
    graph: { from: 2080, side: "up" },
    title: "Burger King France",
    place: "Enéance",
    points: [
      { icon: Smartphone, text: "Apps web et mobile, équipe de 12 personnes" },
      { icon: Tablet, text: "App tablette pour les équipiers en restaurant" },
      { icon: Users, text: "Encadrement de stagiaires et soutien technique" },
    ],
  },
  {
    date: "Demain",
    kind: "next",
    ref: "feature/next",
    graph: { from: 2460, side: "down" },
    title: "Et maintenant ?",
    place: "L’aventure continue…",
    points: [],
  },
]

export const STACK = [
  {
    name: "Frontend",
    description: "Développement d’interfaces modernes et performantes.",
    color: "#c5ade3",
    items: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "React Query",
      "Tailwind CSS",
      "Electron",
    ],
  },
  {
    name: "Backend",
    description: "Conception d’APIs robustes et sécurisées.",
    color: "#ff6fb5",
    items: ["Nest.js", "Node.js", "Express", "API de paiement", "SSO"],
  },
  {
    name: "DevOps & Infra",
    description: "Déploiement et automatisation des environnements.",
    color: "#ffd166",
    items: ["Azure", "QA → Production", "App stores"],
  },
  {
    name: "Data & Storage",
    description: "Gestion et optimisation des données.",
    color: "#6fe3c4",
    items: ["Strapi CMS", "Intégration API"],
  },
  {
    name: "Design & UX",
    description: "Création d’expériences utilisateur efficaces.",
    color: "#7fb4ff",
    items: ["UI/UX Design", "Ergonomie", "Accessibilité", "SEO"],
  },
]
