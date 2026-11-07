
import Coverflow from "./components/Coverflow";
import "./App.css";
import Background from "./components/Background";
import LiquidCursor from "./components/LiquidCursor";


function App() {
  return (
    <div className="archive-page">
      <Background />
       <LiquidCursor />


      
<header className="site-header">

  <a href="#home" className="brand">
    <img src="/images/shaids-logo.png" alt="SHAIDS Logo" />

    <div className="brand-info">
      <span className="brand-name">SHAIDS</span>
      <span className="brand-subtitle">AI & DATA SCIENCE</span>
    </div>
  </a>

  <nav className="site-nav">
    <a href="#home">HOME</a>
    <a href="#achievements">ACHIEVEMENTS</a>
    <a href="#about">ABOUT</a>
  </nav>

  <div className="header-location">
    DMCE · NAVI MUMBAI
  </div>

</header>


      <main id="home">
        <section id="achievements">
          <Coverflow />
        </section>
      </main>

      

<footer className="site-footer" id="about">
<div className="footer-curve" aria-hidden="true">
  <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
    <path
      d="M0,65 C360,5 1080,5 1440,65"
      className="curve-line"
    />
  </svg>
</div>
  {/* FLOATING PARTICLES */}
  <div className="footer-particles" aria-hidden="true">
    <span className="footer-particle particle-one" />
    <span className="footer-particle particle-two" />
    <span className="footer-particle particle-three" />
    <span className="footer-particle particle-four" />
    <span className="footer-particle particle-five" />
    <span className="footer-particle particle-six" />
  </div>

  {/* FOOTER CONTENT */}
  <div className="footer-main">

    {/* BRAND */}
    <div className="footer-brand">
      <div className="footer-logo">
        <img src="/images/shaids-logo.png" alt="SHAIDS Logo" />
        <span>SHAIDS</span>
      </div>

      <p className="footer-tagline">
        Engineering the future.
      </p>

      <p className="footer-description">
        Artificial Intelligence & Data Science Department
        at Datta Meghe College of Engineering.
      </p>
    </div>

    {/* QUICK LINKS */}
    <div className="footer-links">
      <h3>EXPLORE</h3>

      <a href="#home">Home</a>
      <a href="#achievements">Achievements</a>
      <a href="#about">About</a>
    </div>

    
    {/* LOCATION + SOCIAL LINKS */}
    <div className="footer-contact">
      <h3>FIND US</h3>

      <p>SHAIDS · DMCE</p>
      <p>Navi Mumbai, Maharashtra</p>
      <p>AI & Data Science</p>

      <div className="footer-socials">
        <h3>CONNECT WITH US</h3>

        <div className="social-links">
          <a
            href="https://www.instagram.com/shaidsdmce/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <span>IG</span>
            Instagram
          </a>

          <a
            href="https://www.linkedin.com/company/shaids-dmce/home/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <span>in</span>
            LinkedIn
          </a>

          <a
            href="https://www.youtube.com/@shaids-dmce"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <span>YT</span>
            YouTube
          </a>

          <a
            href="https://shaidsdmce.app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Website"
          >
            <span>↗</span>
            Website
          </a>
        </div>
      </div>
    </div>

  </div>

  {/* BOTTOM BAR */}
  <div className="footer-bottom">
    <span>© 2026 SHAIDS · DMCE</span>
    <span>MADE WITH CURIOSITY & INNOVATION</span>
  </div>

</footer>


    </div>
  );
}

export default App;
