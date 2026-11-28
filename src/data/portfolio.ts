// Edit this file to update the content of the site.

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email" | "x";
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface Portfolio {
  name: string;
  title: string;
  tagline: string;
  about: string[];
  skills: Record<string, string[]>;
  projects: Project[];
  experience: Experience[];
  socials: SocialLink[];
}

export const portfolio: Portfolio = {
  name: "Utku Alavanda",
  title: "Software Developer",
  tagline: "I build fast, accessible and well-tested web applications.",
  about: [
    "Write a short introduction about yourself here: what you do, what you care about and what you are looking for next.",
    "Add a second paragraph with a bit more detail, such as the kinds of problems you enjoy solving or the teams you have worked with.",
  ],
  skills: {
    Languages: ["TypeScript", "JavaScript", "HTML", "CSS"],
    Frontend: ["React", "Material UI", "Emotion"],
    Tooling: ["Vite+", "Vitest", "Oxlint", "Oxfmt", "Git"],
  },
  projects: [
    {
      title: "Portfolio",
      description:
        "This website. Built with React, TypeScript and Material UI on the Vite+ toolchain.",
      tags: ["React", "TypeScript", "MUI", "Vite+"],
      repo: "https://github.com/utkualavanda/portfolio",
    },
    {
      title: "Project Two",
      description:
        "Describe a project you are proud of, the problem it solves and your role in it.",
      tags: ["Tag", "Another tag"],
    },
    {
      title: "Project Three",
      description: "Another project. Link the source code and a live demo if you have them.",
      tags: ["Tag"],
    },
  ],
  experience: [
    {
      role: "Your Role",
      company: "Company Name",
      period: "2024 — Present",
      summary: "One or two sentences about what you worked on and the impact you had.",
    },
    {
      role: "Previous Role",
      company: "Previous Company",
      period: "2022 — 2024",
      summary: "One or two sentences about what you worked on and the impact you had.",
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/utkualavanda", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  ],
};
