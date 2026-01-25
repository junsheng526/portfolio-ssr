import "../styles/Footer.scss";

export const Footer = () => (
  <footer className="footer">
    <p className="footer-text">
      Loosely designed in{" "}
      <a
        href="https://www.figma.com/"
        className="footer-link"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Figma (opens in a new tab)"
      >
        Figma
      </a>{" "}
      and hand-coded with React and TypeScript in{" "}
      <a
        href="https://code.visualstudio.com/"
        className="footer-link"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Visual Studio Code (opens in a new tab)"
      >
        Visual Studio Code
      </a>
      . Powered by{" "}
      <a
        href="https://nextjs.org/"
        className="footer-link"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Next.js (opens in a new tab)"
      >
        Next.js
      </a>
      , deployed with{" "}
      <a
        href="https://vercel.com/"
        className="footer-link"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Vercel (opens in a new tab)"
      >
        Vercel
      </a>
      , and set in the{" "}
      <a
        href="https://rsms.me/inter/"
        className="footer-link"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Inter (opens in a new tab)"
      >
        Inter
      </a>{" "}
      typeface.
    </p>
  </footer>
);
