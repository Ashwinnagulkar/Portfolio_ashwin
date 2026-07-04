import "./Hero.css";
import profileImage from "../assets/portfolio.jpeg";
// 📥 1. IMPORT YOUR RESUME FILE FROM THE ASSETS FOLDER
import AshwinResume from "../assets/Ashwin_Resume.pdf";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <div className="hero-text">
          <h1>Ashwin Nagulkar</h1>

          <h2>Data Analyst
          </h2>

          <p>
             SQL | Power BI | Excel | Python | Statistics | DAX |
            Power Query | Prompt Engineering
          </p>

          <div className="hero-buttons">
            {/* 📄 2. WIRED RESUME DOWNLOAD LINK BUTTON */}
            <a 
              href={AshwinResume} 
              download="Ashwin_Resume.pdf" 
              style={{ textDecoration: 'none' }}
            >
              <button className="resume-btn">
                📄 Resume
              </button>
            </a>

            {/* GitHub Button linked to your profile */}
            <a 
              href="https://github.com/Ashwinnagulkar" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <button className="github-btn">
                <span>🐙</span> GitHub
              </button>
            </a>

            {/* LinkedIn Button linked to your profile */}
            <a 
              href="https://www.linkedin.com/in/ashwin-nagulkar-163693319" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <button className="linkedin-btn">
                <span>💼</span> LinkedIn
              </button>
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src={profileImage} alt="Ashwin Nagulkar" />
        </div>

      </div>
    </section>
  );
}

export default Hero;