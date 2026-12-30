const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-badge">Freelance React Frontend Developer</span>
          <h3 className="footer-name">Juan Clemente Guerrero de la Torre</h3>
          <p className="footer-pitch">
            Building fast, responsive, accessible web interfaces with React,
            modern CSS, and clean component architecture.
          </p>
        </div>

        <div className="footer-links">
          <a
            href="mailto:jugude@alumnatflorida.es"
            className="footer-link-card"
          >
            <span className="footer-link-label">Email</span>
            <span className="footer-link-value">jugude@alumnatflorida.es</span>
          </a>

          <a
            href="https://github.com/Juanakas"
            target="_blank"
            rel="noreferrer"
            className="footer-link-card"
          >
            <span className="footer-link-label">GitHub</span>
            <span className="footer-link-value">Juanakas</span>
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2027 Juan Clemente Guerrero de la Torre</span>
          <span className="footer-stack">React · Vite · JavaScript · CSS3</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;