import "../styles/AboutSection.scss";
import PROFILE_IMAGE from "../public/images/hero-image.png";
import Image from "next/image";

export const AboutSection = () => (
  <section id="about" className="aboutSection" aria-label="About me">
    <div className="stickyHeader">
      <h2 className="heading">About</h2>
    </div>
    <div>
      <div className="img-container">
        <Image className="img" src={PROFILE_IMAGE} alt="Jun Sheng" />
      </div>
      <p className="paragraph">
        I’m a front-end developer with experience building scalable web and
        mobile applications across fintech, banking, and enterprise
        environments. My work spans from modernizing legacy systems to
        architecting micro-frontends and cross-platform apps, with a focus on
        maintainability, performance, and user experience.
      </p>
      <p className="paragraph">
        Currently, I'm a Specialist, Front-End Developer at{" "}
        <a
          className="link"
          href="https://www.touchngo.com.my/ewallet/"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="TNG Digital (opens in a new tab)"
        >
          TNG Digital
        </a>
        , where I develop and maintain scalable web applications using Vue.js,
        TypeScript, and modern tooling. I help drive modular architecture and
        internal libraries, and collaborate across teams to deliver robust,
        maintainable solutions in an agile environment.
      </p>
      <p className="paragraph">
        Previously, I worked as a Web Application Developer at{" "}
        <a
          className="link"
          href="https://www.cyber-village.net/"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Cyber Village (opens in a new tab)"
        >
          Cyber Village
        </a>
        , where I contributed to the revamp of a banking mobile app, migrating
        from Angular/Ionic to React Native, and integrating Redux for scalable
        state management. I also gained experience with legacy Java/JSP systems
        and RESTful APIs, supporting both frontend and backend enhancements.
      </p>
      <p className="paragraph">
        I hold a Bachelor of Computer Science (Hons) in Software Engineering
        from{" "}
        <a
          className="link"
          href="https://www.tarc.edu.my/"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="TARUMT (opens in a new tab)"
        >
          TARUMT
        </a>
        , where I learned the foundations of software development, SDLC, and
        project management. Outside of work, I enjoy climbing, tennis, and
        exploring new technologies.
      </p>
    </div>
  </section>
);
