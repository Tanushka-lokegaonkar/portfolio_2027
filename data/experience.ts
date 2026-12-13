export interface ExperienceItem {
  id: string;
  slideNumber: string;
  companyShort: string;
  company: string;
  role: string;
  project?: string;
  description: string;
  keyContribution?: string;
  skills: string[];
}

export const EXPERIENCE_CONTENT = {
  heading: "MY WORK EXPERIENCE",
  clickToOpenTop: "CLICK",
  clickToOpenBottom: "TO OPEN",
  astronautAlt: "Astronaut celebrating on Earth",
  earthAlt: "Planet Earth",
  internships: [
    {
      id: "piscis-networks",
      slideNumber: "01",
      companyShort: "PISCIS NETWORKS",
      company: "Piscis Networks Pvt. Ltd.",
      role: "Machine Learning Intern",
      description:
        "Developed the Piscis NMS AI Assistant, enabling network engineers to query live and historical network management data using natural language.",
      skills: [
        "Python",
        "FastAPI",
        "LLMs",
        "MongoDB",
        "React",
        "Server-Sent Events",
      ],
    },
    {
      id: "tata-communications",
      slideNumber: "02",
      companyShort: "TATA COMMUNICATIONS",
      company: "Tata Communications Limited.",
      role: "OT Cybersecurity Intern",
      description:
        "Worked on OT cybersecurity frameworks, policies and industrial network security documentation.",
      keyContribution:
        "The documentation was adopted by three internal teams.",
      skills: [
        "OT Cybersecurity",
        "Industrial Network Security",
        "Security Frameworks",
        "Technical Documentation",
      ],
    },
    {
      id: "pistartech",
      slideNumber: "03",
      companyShort: "PISTARTECH",
      company: "PiStarTech",
      role: "Software Development Intern",
      project: "Podiascanner Mat",
      description:
        "Enhanced the Podiascanner application by automating data workflows using Python, implementing BMI and report ID generation, exporting 1,024-sensor data using NumPy and Pandas, and rebuilding contour-based foot-pressure visualizations.",
      keyContribution:
        "Collaborated with cross-functional teams to ensure accurate analytics and consistent UI/UX.",
      skills: [
        "Python",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Automation",
        "File Handling",
        "Data Visualization",
        "UI/UX Integration",
      ],
    },
  ] satisfies ExperienceItem[],
} as const;
