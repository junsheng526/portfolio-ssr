export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Instagram";
  href: string;
  label: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  organizationUrl: string;
  type: "work" | "education";
  description: string;
  tags: string[];
}

export interface SkillModule {
  id: string;
  title: string;
  subtitle: string;
  span: "wide" | "narrow";
  skills: string[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
}

export const PORTFOLIO_DATA = {
  identity: {
    eyebrow: "JUN SHENG · FRONTEND ENGINEER",
    name: "Jun Sheng",
    subtitle: "Frontend Engineer",
    positioning:
      "I'm focusing on frontend engineering, clean architecture, maintainable code, and great user experience.",
    location: "Kuala Lumpur, MY",
    timezone: "Asia/Kuala_Lumpur",
    resumeUrl: "/Resume.pdf",
    email: "junshengchoo57@gmail.com",
    domain: "https://www.junshengdev.com/",
    portraitUrl: "/images/hero-image.png",
  },

  specCard: [
    { label: "Location", value: "Kuala Lumpur, MY" },
    { label: "Current Role", value: "Specialist, Front-End Developer" },
    { label: "Focus", value: "Micro-Frontends & Scalable Web/Mobile Apps" },
    { label: "Core Stack", value: "Vue.js, React, TypeScript" },
  ],

  navItems: [
    { id: "about", label: "About", href: "#about" },
    { id: "timeline", label: "Timeline", href: "#timeline" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "resume", label: "Résumé", href: "/Resume.pdf", external: true },
  ] satisfies NavItem[],

  socials: [
    {
      name: "GitHub",
      href: "https://github.com/junsheng526",
      label: "GitHub (opens in a new tab)",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/junshengchoo57/",
      label: "LinkedIn (opens in a new tab)",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/junsheng_526/",
      label: "Instagram (opens in a new tab)",
    },
  ] satisfies SocialLink[],

  bio: [
    {
      id: "intro",
      segments: [
        {
          text: "I'm a front-end developer with experience building scalable web and mobile applications across fintech, banking, and enterprise environments. My work spans from modernizing legacy systems to architecting micro-frontends and cross-platform apps, with a focus on maintainability, performance, and user experience.",
        },
      ],
    },
    {
      id: "tng",
      segments: [
        { text: "Currently, I'm a Specialist, Front-End Developer at " },
        {
          text: "TNG Digital",
          href: "https://www.touchngo.com.my/ewallet/",
        },
        {
          text: ", where I develop and maintain scalable web applications using Vue.js, TypeScript, and modern tooling. I help drive modular architecture and internal libraries, and collaborate across teams to deliver robust, maintainable solutions in an agile environment.",
        },
      ],
    },
    {
      id: "cyber-village",
      segments: [
        { text: "Previously, I worked as a Web Application Developer at " },
        {
          text: "Cyber Village",
          href: "https://www.cyber-village.net/",
        },
        {
          text: ", where I contributed to the revamp of a banking mobile app, migrating from Angular/Ionic to React Native, and integrating Redux for scalable state management. I also gained experience with legacy Java/JSP systems and RESTful APIs, supporting both frontend and backend enhancements.",
        },
      ],
    },
    {
      id: "education",
      segments: [
        {
          text: "I hold a Bachelor of Computer Science (Hons) in Software Engineering from ",
        },
        {
          text: "TARUMT",
          href: "https://www.tarc.edu.my/",
        },
        {
          text: ", where I learned the foundations of software development, SDLC, and project management.",
        },
      ],
    },
  ],

  timeline: [
    {
      id: "tng-digital",
      period: "Nov 2024 — Present",
      role: "Specialist, Front-End Developer",
      organization: "TNG Digital",
      organizationUrl: "https://www.touchngo.com.my/ewallet/",
      type: "work",
      description:
        "Develop scalable Vue.js (Vue 2 & 3) applications with TypeScript across legacy and modern architectures. Contribute to a Micro-Frontend ecosystem, shared libraries, and robust testing with Vitest to ensure maintainability and quality. Collaborate in Agile teams using Jira and Confluence to deliver modular, production-ready features.",
      tags: [
        "JavaScript",
        "TypeScript",
        "Vue.js",
        "Storybook",
        "State Management",
        "Vitest",
        "Vite",
        "Webpack",
        "Micro-Frontends",
        "GitLab",
        "CI/CD",
      ],
    },
    {
      id: "cyber-village-dev",
      period: "Dec 2023 — Nov 2024",
      role: "Web Application Developer",
      organization: "Cyber Village",
      organizationUrl: "https://www.cyber-village.net/",
      type: "work",
      description:
        "Helped migrate a banking mobile app from Angular/Ionic to React Native, improving performance and cross-platform experience. Built a scalable architecture using Redux and Redux-Saga while ensuring secure API integration and feature parity. Worked closely with designers and backend engineers to deliver a consistent, high-quality product.",
      tags: [
        "JavaScript",
        "TypeScript",
        "Java",
        "React Native",
        "Redux",
        "DBeaver",
        "RESTful",
        "Microservices",
      ],
    },
    {
      id: "cyber-village-intern",
      period: "Jun 2023 — Dec 2023",
      role: "Internship Web Application Developer",
      organization: "Cyber Village",
      organizationUrl: "https://www.cyber-village.net/",
      type: "work",
      description:
        "Supported development of a banking app using Angular and Ionic by implementing change requests and fixing bugs. Assisted with a legacy JSP system and RESTful API integrations to maintain smooth frontend–backend communication. Gained hands-on experience with debugging, testing, and Agile team workflows.",
      tags: [
        "JavaScript",
        "TypeScript",
        "Angular",
        "Java",
        "JavaServer Pages (JSP)",
        "DBeaver",
        "RESTful",
        "Microservices",
      ],
    },
    {
      id: "tarumt",
      period: "Oct 2020 — Dec 2023",
      role: "Bachelor of Computer Science (Hons) Software Engineering",
      organization: "TARUMT",
      organizationUrl: "https://www.tarc.edu.my/",
      type: "education",
      description:
        "Earned a Bachelor of Computer Science (Hons) in Software Engineering with strong foundations in full-stack development and system design. Completed team-based projects covering web and mobile applications while applying SDLC, QA, and project management practices.",
      tags: [
        "Mobile Application Development",
        "Software Development Life Cycle (SDLC)",
        "Software Quality Assurance",
        "Software Project Management",
      ],
    },
  ] satisfies TimelineEntry[],

  skillModules: [
    {
      id: "frontend-mfe",
      title: "Frontend & Micro-Frontends",
      subtitle: "Modular UI architecture, design systems, and state orchestration",
      span: "wide",
      skills: [
        "TypeScript",
        "JavaScript",
        "Vue.js",
        "Micro-Frontends",
        "State Management",
        "Storybook",
        "Angular",
      ],
    },
    {
      id: "mobile-cross-platform",
      title: "Mobile & Cross-Platform",
      subtitle: "Native-feel banking apps and cross-platform migrations",
      span: "narrow",
      skills: [
        "React Native",
        "Redux",
        "Mobile Application Development",
      ],
    },
    {
      id: "testing-tooling",
      title: "Testing & Tooling",
      subtitle: "Automated quality gates, modern bundlers, and CI pipelines",
      span: "narrow",
      skills: [
        "Vitest",
        "Vite",
        "Webpack",
        "GitLab",
        "CI/CD",
        "Software Quality Assurance",
        "Software Development Life Cycle (SDLC)",
        "Software Project Management",
      ],
    },
    {
      id: "backend-apis",
      title: "Backend & APIs",
      subtitle: "Enterprise service integration and legacy system interoperability",
      span: "wide",
      skills: [
        "RESTful",
        "Microservices",
        "Java",
        "JavaServer Pages (JSP)",
        "DBeaver",
      ],
    },
  ] satisfies SkillModule[],

  footer: {
    attribution:
      "Built with Next.js, TypeScript, Three.js, and Tailwind CSS — deployed on Vercel.",
  },
} as const;
