import { HERO_CONTENT } from "./hero";

export interface ProjectItem {
  id: string;
  shortLabel: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  statusBadge?: string;
}

export interface GameLinkItem {
  id: string;
  name: string;
  href: string;
}

export const PROJECTS_CONTENT = {
  heading: "MY PROJECTS",
  gamesLabel: "MY GAMES",
  clickToOpenTop: "CLICK",
  clickToOpenBottom: "TO OPEN",
  astronautAlt: "Astronaut giving a thumbs up",
  earthAlt: "Planet Earth",
  contactLabel: HERO_CONTENT.contactLabel,
  contactHref: HERO_CONTENT.contactHref,
  projects: [
    {
      id: "intellimail",
      shortLabel: "PROJECT 1",
      title: "IntelliMail – AI-Powered Email Intelligence App",
      description:
        "An Android application that uses NLP and machine learning to classify emails, identify user intent and generate concise email summaries.",
      technologies: [
        "Python",
        "NLP",
        "DistilBERT",
        "Machine Learning",
        "TensorFlow Lite",
        "Android",
      ],
      githubUrl: "https://github.com/Tanushka-lokegaonkar/Intelli_Mail",
    },
    {
      id: "piscis-nms",
      shortLabel: "PROJECT 2",
      title: "Piscis NMS AI Assistant",
      description:
        "An AI-powered natural-language assistant developed during my Machine Learning internship at Piscis Networks. It enables network engineers to query live and historical network management data using natural language.",
      technologies: [
        "Python",
        "FastAPI",
        "LLMs",
        "MongoDB",
        "React",
        "Server-Sent Events",
      ],
      statusBadge: "ML Internship Project · Piscis Networks",
    },
    {
      id: "hybrid-agentic-middleware",
      shortLabel: "PROJECT 3",
      title: "Hybrid Agentic Architecture Middleware",
      description:
        "A research project exploring feasibility- and requirement-aware autonomy allocation for transforming conventional software into hybrid agentic architectures.",
      technologies: [
        "Python",
        "NetworkX",
        "LLMs",
        "Knowledge Graphs",
        "Graph Algorithms",
      ],
      statusBadge: "Ongoing Research",
    },
  ] satisfies ProjectItem[],
  games: [
    {
      id: "night-ace",
      name: "Night Ace",
      href: "https://game3-coral.vercel.app/",
    },
    {
      id: "spell-dash",
      name: "Spell Dash",
      href: "https://game2-tau.vercel.app/",
    },
    {
      id: "snake-game",
      name: "Snake game",
      href: "https://game-bay-seven.vercel.app/",
    },
  ] satisfies GameLinkItem[],
} as const;
