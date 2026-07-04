import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        
        {/* Left Side: Professional Narrative */}
        <div className="about-content">
          <h2 className="about-title">About Me</h2>
          <p className="about-lead">
                Data Analyst passionate about transforming raw data into meaningful insights that support smarter business decisions. I enjoy solving real-world problems through data analysis, visualization, and storytelling.
          </p>
          <p className="about-text">
                  I have hands-on experience in SQL, Excel, Power BI, Python, and
            Statistics. From cleaning and transforming data to building
            interactive dashboards and writing complex SQL queries, I focus on
            delivering accurate and actionable insights.
          </p>
          <p className="about-text">
                       I believe that data is valuable only when it helps people make better
            decisions. My goal is to create clean data models, automate reporting,
            and present information in a way that is simple, interactive, and
            impactful.
          </p>
        </div>

        {/* Right Side: Core Focus & Tech Grid */}
        <div className="about-focus-card">
          <div className="focus-header">
            <h3>Core Expertise & Stack</h3>
            <span className="pulse-dot"></span>
          </div>
          
          <div className="tech-grid">
            <div className="tech-tag">🐍 Python</div>
            <div className="tech-tag">📊 Power BI</div>
            <div className="tech-tag">🗄️ SQL / MySQL</div>
            <div className="tech-tag">📈 Excel</div>
            <div className="tech-tag">📉 Statistics</div>
            <div className="tech-tag">🤖 Prompt Engineering</div>
          </div>

          <div className="about-metrics">
            <div className="metric-item">
              <span className="metric-number">ETL</span>
              <span className="metric-label">Data Preparation</span>
            </div>
            <div className="metric-item">
              <span className="metric-number">BI</span>
              <span className="metric-label">Interactive Dashboards</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;