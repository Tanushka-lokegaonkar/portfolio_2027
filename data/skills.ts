import { HERO_CONTENT } from "./hero";

export interface SkillItem {
  id: string;
  name: string;
}

export const SKILLS_CONTENT = {
  heading: "MY SKILLS",
  subheading: "HERE IS A LIST OF SOME OF MY SKILLS",
  astronautAlt: "Astronaut standing with a laptop",
  earthAlt: "Planet Earth",
  skills: [
    { id: "java", name: "Java" },
    { id: "python", name: "Python" },
    { id: "javascript", name: "JavaScript" },
    { id: "react", name: "React.js" },
    { id: "nextjs", name: "Next.js" },
    { id: "fastapi", name: "FastAPI" },
    { id: "machine-learning", name: "Machine Learning" },
    { id: "deep-learning", name: "Deep Learning" },
    { id: "genai", name: "GenAI" },
    { id: "mongodb", name: "MongoDB" },
    { id: "postgresql", name: "PostgreSQL" },
    { id: "git", name: "Git" },
    { id: "docker", name: "Docker" },
    { id: "ot-ics-cybersecurity", name: "OT & ICS Cybersecurity" },
  ] satisfies SkillItem[],
  contactLabel: HERO_CONTENT.contactLabel,
  contactHref: HERO_CONTENT.contactHref,
  socialLinks: HERO_CONTENT.socialLinks,
} as const;
