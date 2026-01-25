import "../styles/TimelineSection.scss";

interface TimelineItem {
  period: string;
  title: string;
  company?: string;
  companyUrl?: string;
  description: string;
  tags: string[];
}

const timelineData: TimelineItem[] = [
  {
    period: "Nov 2024 — Present",
    title: "Specialist, Front-End Developer",
    company: "TNG Digital",
    companyUrl: "https://www.touchngo.com.my/ewallet/",
    description: `Develop scalable Vue.js (Vue 2 & 3) applications with TypeScript across legacy and modern architectures. Contribute to a Micro-Frontend ecosystem, shared libraries, and robust testing with Vitest to ensure maintainability and quality. Collaborate in Agile teams using Jira and Confluence to deliver modular, production-ready features.`,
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
    period: "Dec 2023 — Nov 2024",
    title: "Web Application Developer",
    company: "Cyber Village",
    companyUrl: "https://www.cyber-village.net/",
    description: `Helped migrate a banking mobile app from Angular/Ionic to React Native, improving performance and cross-platform experience. Built a scalable architecture using Redux and Redux-Saga while ensuring secure API integration and feature parity. Worked closely with designers and backend engineers to deliver a consistent, high-quality product.`,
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
    period: "Jun 2023 — Dec 2023",
    title: "Internship Web Application Developer",
    company: "Cyber Village",
    companyUrl: "https://www.cyber-village.net/",
    description: `Supported development of a banking app using Angular and Ionic by implementing change requests and fixing bugs. Assisted with a legacy JSP system and RESTful API integrations to maintain smooth frontend–backend communication. Gained hands-on experience with debugging, testing, and Agile team workflows.`,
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
    period: "Oct 2020 — Dec 2023",
    title: "Bachelor of Computer Science (Hons) Software Engineering",
    company: "TARUMT",
    companyUrl: "https://www.tarc.edu.my/",
    description: `Earned a Bachelor of Computer Science (Hons) in Software Engineering with strong foundations in full-stack development and system design. Completed team-based projects covering web and mobile applications while applying SDLC, QA, and project management practices.`,
    tags: [
      "Mobile Application Development",
      "Software Development Life Cycle (SDLC)",
      "Software Quality Assurance",
      "Software Project Management",
    ],
  },
];

export const TimelineSection = () => {
  return (
    <section
      id="timeline"
      className="timeline-section"
      aria-label="Work experience"
    >
      <div className="timeline-header">
        <h2 className="timeline-header-title">Experience</h2>
      </div>
      <div>
        <ol className="timeline-list">
          {timelineData.map((item, idx) => (
            <li className="timeline-item" key={idx}>
              <div className="timeline-item-inner">
                <div className="timeline-item-bg"></div>
                <header className="timeline-period" aria-label={item.period}>
                  {item.period}
                </header>
                <div className="timeline-content">
                  <h3 className="timeline-title">
                    <div>
                      {item.companyUrl ? (
                        <a
                          className="timeline-link"
                          href={item.companyUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          <span>
                            {item.title} · <span>{item.company}</span>
                          </span>
                        </a>
                      ) : (
                        <span>{item.title}</span>
                      )}
                    </div>
                  </h3>
                  <ul className="timeline-description">
                    {item.description
                      .split("\n")
                      .filter((line) => line.trim())
                      .map((line, i) => (
                        <li key={i}>{line.replace(/^- /, "").trim()}</li>
                      ))}
                  </ul>
                  <ul className="timeline-tags" aria-label="Technologies used">
                    {item.tags.map((tag, tagIdx) => (
                      <li key={tagIdx}>
                        <div className="timeline-tag">{tag}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="timeline-resume-link">
        <a
          className="resume-link"
          href="/Resume.pdf"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="View Full Résumé (opens in a new tab)"
        >
          View Full
          <span className="resume-link-label">
            Résumé
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="resume-link-icon"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
};
