import "./HireMe.css";

function HireMe() {
  return (
    <section className="hireme-section" id="hire">
      <div className="hireme-card">
        
        {/* ⚡ SVG elements for the drawing border effect */}
        <svg className="card-border-svg" xmlns="http://www.w3.org/2000/svg">
          <rect className="card-rect" x="0" y="0" width="100%" height="100%" />
        </svg>

        <h2>Let's Work Together</h2>

        <p>
           Looking for a Data Analyst who can transform raw data into meaningful
          business insights using SQL, Power BI, Excel, Python, and Statistics?
          Let's connect and build data-driven solutions together.
        </p>

        <div className="contact-info">
          {/* 📧 CARD 1: INWARD FILL */}
          <div className="contact-item">
            <span>📧 ashwinnagulkar88@gmail.com</span>
          </div>

          {/* 📱 CARD 2: SIDE SLIDER (Text wrapper ensures visibility) */}
          <div className="contact-item">
            <span>📱 +91 9356524297</span>
          </div>

          {/* 💼 CARD 3: 3D CUBE FLIP (Split front and back faces) */}
          <div className="contact-item cube-item">
            <a
              href="https://www.linkedin.com/in/ashwin-nagulkar-163693319"
              target="_blank"
              rel="noopener noreferrer"
              className="cube-link"
            >
              <div className="cube-face front">
                💼 LinkedIn Profile
              </div>
              <div className="cube-face back">
                View Profile 🚀
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HireMe;