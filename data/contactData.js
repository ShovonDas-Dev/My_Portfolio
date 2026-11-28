// PASTE YOUR LINKS HERE:
// 1. Put your email in `email` below.
// 2. Replace linkedin and github with full URLs (https://...).
// Empty links are hidden automatically, so there are no dead links on the page.
// To add more social cards, add another item to `socialLinks` with a full URL.

const email = "shovonkumar.das@outlook.com";
const linkedin = "https://www.linkedin.com/in/shovonkumardas";
const github = "https://github.com/ShovonDas-Dev";

export const contactData = {
  label: "Contact",
  headline: "Let's build something",
  highlightedWord: "together.",
  subtitle:
    "Have a project, an opportunity or just want to say hi? My inbox is always open.",
  availability: "Open to junior opportunities",

  email,
  linkedin,
  github,

  emailLabel: "Email",
  copyLabel: "Copy",
  copiedLabel: "Copied!",

  // Arrow shown on every social card. Hidden from screen readers.
  socialArrow: "↗",
  socialLinks: [
    { id: "linkedin", name: "LinkedIn", href: linkedin, icon: "linkedin" },
    { id: "github", name: "GitHub", href: github, icon: "github" },
  ],

  form: {
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    submitLabel: "Send message →",
    note: "Opens your email app with the message ready to send.",
    subjectPrefix: "Portfolio message from",
    fromLabel: "From:",
  },

  footerText: "© 2026 Shovon Kumar Das",
  builtWith: "Built with Next.js",
};
