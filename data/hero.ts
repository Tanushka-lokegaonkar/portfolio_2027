export interface SocialLinkItem {
  id: "github" | "instagram" | "linkedin" | "huggingface";
  label: string;
  href: string | null;
}

export const HERO_CONTENT = {
  eyebrow: "A MESSAGE FROM EARTH",
  headline: "HELLO FELLOW GALAXY MEMBER",
  nameHeading: "I AM TANUSHKA",
  contactLabel: "CONTACT ME",
  contactHref: "#contact",
  clickToOpenTop: "CLICK",
  clickToOpenBottom: "TO OPEN",
  introPanelText:
    "Hey, I'm Tanushka, a Computer Science student at VIT Vellore interested in Software Engineering, AI and Machine Learning. I enjoy building intelligent applications, exploring new technologies, and turning ideas into practical solutions.",
  portraitAlt: "Portrait of Tanushka",
  socialLinks: [
    { id: "github", label: "GitHub", href: "https://github.com/Tanushka-lokegaonkar" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/tanushkaloke?igsh=MXE1ZDM1emFscGllYw%3D%3D" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/tanushka-lokegaonkar-b9aa5b293" },
    { id: "huggingface", label: "Hugging Face", href: "https://huggingface.co/Tanushka-lokegaonkar" },
  ] satisfies SocialLinkItem[],
} as const;

