import { HERO_CONTENT } from "./hero";

export const CONTACT_LIMITS = {
  maxEmailLength: 254,
  maxSubjectLength: 150,
  maxMessageLength: 2000,
} as const;

export const CONTACT_CONTENT = {
  goBackLabel: "GO BACK",
  heading: "CONTACT ME",
  emailLabel: "EMAIL :",
  subjectLabel: "SUBJECT :",
  messageLabel: "MESSAGE :",
  emailPlaceholder: "you@example.com",
  subjectPlaceholder: "Reason for reaching out",
  messagePlaceholder: "Write your message here...",
  submitIdle: "Submit",
  submitLoading: "Sending...",
  successMessage: "Message sent successfully! I'll get back to you soon.",
  errorMessage: "Unable to send your message. Please try again.",
  socialLinks: HERO_CONTENT.socialLinks,
} as const;
