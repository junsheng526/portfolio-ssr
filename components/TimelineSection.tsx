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
    description: `
      \nDeveloped and maintained scalable web applications using Vue.js (Vue 2 & 3) with TypeScript, Vite, and Webpack, adapting to both legacy and modern project requirements.
      \nImplemented Micro-Frontend architecture to enable modular, independently deployable features across multiple teams.
      \nUtilized Pinia and Vuex for state management, depending on project architecture and version compatibility.
      \nWrote unit and integration tests using Vitest to ensure code quality, maintainability, and test coverage.
      \nBuilt and maintained custom internal libraries, shared component libraries, and boilerplate setups to standardize development and speed up onboarding.
      \nFollowed Agile methodologies with tools like Jira for sprint planning and task tracking, and Confluence for technical documentation and team collaboration.
      \nActively participated in daily standups, sprint reviews, and retrospectives to promote continuous improvement and transparency.
      `,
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
    description: `
      \nParticipated in the revamp of a banking mobile application, migrating from Angular/Ionic to React Native for improved performance, native UX, and cross-platform efficiency.
      \nRe-architected the application with a scalable React Native structure, applying best practices in component organization, navigation, and styling.
      \nIntegrated Redux for state management and used Redux-Saga for handling complex asynchronous workflows and side effects.
      \nEnsured seamless feature parity during migration by analyzing and replicating key business logic and user flows.
      \nWorked closely with UI/UX teams to modernize the design and deliver a consistent experience across iOS and Android platforms.
      \nCollaborated with backend engineers to ensure secure API integration, data flow, and adherence to banking compliance standards.
      \nFocused on code maintainability, modularization, and performance optimization to ensure long-term scalability.
      `,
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
    description: `
      \nContributed to the development and maintenance of a banking mobile application built with Angular and Ionic, primarily focusing on implementing change requests (CRs) and fixing bugs to improve user experience and app stability.
      \nWorked on a legacy JSP-based web application, collaborating on both frontend updates and Java backend logic enhancements.
      \nGained hands-on experience with RESTful APIs, integrating frontend and backend components to ensure smooth data flow and user interactions.
      \nAssisted in debugging, testing, and optimizing code across the full stack to support new features and maintain performance.
      \nParticipated in code reviews and Agile team meetings, improving understanding of development workflows and real-world SDLC processes.
      `,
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
    description: `
      \nContributed to the development and maintenance of a banking mobile application built with Angular and Ionic, primarily focusing on implementing change requests (CRs) and fixing bugs to improve user experience and app stability.
      \nWorked on a legacy JSP-based web application, collaborating on both frontend updates and Java backend logic enhancements.
      \nGained hands-on experience with RESTful APIs, integrating frontend and backend components to ensure smooth data flow and user interactions.
      \nAssisted in debugging, testing, and optimizing code across the full stack to support new features and maintain performance.
      \nParticipated in code reviews and Agile team meetings, improving understanding of development workflows and real-world SDLC processes.
      `,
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
      id="experience"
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
    </section>
  );
};
