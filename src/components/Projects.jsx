import "./Projects.css";
import { useState } from "react";

/* =======================
   PIZZA SALES IMAGES
======================= */
import pizzaHome from "../assets/Pizza-Home.png";
import pizzaBestWorst from "../assets/Pizza-Best-Worst-seller.png";

/* =======================
   WORKFORCE IMAGES
======================= */
import executiveOverview from "../assets/Executive Overview Dashboard.png";
import leadershipDashboard from "../assets/Leadership Performance Dashboard.png";
import workforceAnalytics from "../assets/Workforce Analytics Center.png";
import databaseModel from "../assets/Database Relationship Model.png";

/* =======================
   AI WORKFORCE IMAGES
======================= */
import aiOverview from "../assets/AI Workforce Overview.png";
import aiImpact from "../assets/AI Impact Analysis.png";
import workforceInsights from "../assets/Workforce Insights.png";

function Projects() {

  /* =======================
      IMAGE ARRAYS
  ======================= */

  const pizzaImages = [
    pizzaHome,
    pizzaBestWorst,
  ];

  const workforceImages = [
    executiveOverview,
    leadershipDashboard,
    workforceAnalytics,
    databaseModel,
  ];

  const aiImages = [
    aiOverview,
    aiImpact,
    workforceInsights,
  ];

  /* =======================
      IMAGE INDEX
  ======================= */

  const [pizzaIndex, setPizzaIndex] = useState(0);
  const [workforceIndex, setWorkforceIndex] = useState(0);
  const [aiIndex, setAiIndex] = useState(0);

  /* =======================
      NEXT IMAGE
  ======================= */

  const nextPizza = () => {
    setPizzaIndex((pizzaIndex + 1) % pizzaImages.length);
  };

  const nextWorkforce = () => {
    setWorkforceIndex((workforceIndex + 1) % workforceImages.length);
  };

  const nextAI = () => {
    setAiIndex((aiIndex + 1) % aiImages.length);
  };

  /* =======================
      PREVIOUS IMAGE
  ======================= */

  const prevPizza = () => {
    setPizzaIndex(
      (pizzaIndex - 1 + pizzaImages.length) %
      pizzaImages.length
    );
  };

  const prevWorkforce = () => {
    setWorkforceIndex(
      (workforceIndex - 1 + workforceImages.length) %
      workforceImages.length
    );
  };

  const prevAI = () => {
    setAiIndex(
      (aiIndex - 1 + aiImages.length) %
      aiImages.length
    );
  };

  return (

    <section className="projects" id="projects">

      <h2>Featured Projects</h2>

      <div className="projects-grid">

        {/* =======================================================
                    PIZZA SALES PROJECT
        ======================================================== */}

        <div className="project-card">

          <div className="project-image">

            <img
              src={pizzaImages[pizzaIndex]}
              alt="Pizza Sales Dashboard"
            />

            {/* Previous */}

            <button
              className="slider-btn left"
              onClick={prevPizza}
            >
              &#10094;
            </button>

            {/* Next */}

            <button
              className="slider-btn right"
              onClick={nextPizza}
            >
              &#10095;
            </button>

            {/* Counter */}

            <div className="image-counter">
              {pizzaIndex + 1} / {pizzaImages.length}
            </div>

            {/* Dots */}

            <div className="slider-dots">

              {pizzaImages.map((_, index) => (

                <span
                  key={index}
                  className={
                    pizzaIndex === index
                      ? "dot active"
                      : "dot"
                  }
                  onClick={() =>
                    setPizzaIndex(index)
                  }
                ></span>

              ))}

            </div>

          </div>

          {/* ======================= */}

          <div className="project-content">

            <h3>
              Pizza Sales Analysis Dashboard
            </h3>

            <div className="project-description">

              <h4>🎯 Problem Statement</h4>

              <ul>

                <li>
                  Analyze one year of pizza sales
                  to identify business trends,
                  revenue drivers, and
                  underperforming products.
                </li>

              </ul>

              <h4>📊 Key KPIs</h4>

              <ul>

                <li>Total Revenue</li>

                <li>Total Orders</li>

                <li>Average Order Value</li>

                <li>Total Pizzas Sold</li>

                <li>
                  Average Pizzas Per Order
                </li>

              </ul>

              <h4>💡 Major Insights</h4>

              <ul>

                <li>
                  Identified Top 5 Best Selling
                  and Bottom 5 Worst Selling
                  pizzas.
                </li>

                <li>
                  Analyzed daily and monthly
                  sales trends.
                </li>

                <li>
                  Found peak business hours
                  and customer purchasing
                  behavior.
                </li>

                <li>
                  Analyzed sales by category
                  and pizza size.
                </li>

                <li>
                  Built interactive Power BI
                  dashboard for business
                  reporting.
                </li>

              </ul>

              <h4>🛠 Tools Used</h4>

              <p>

                SQL • Power BI • Excel • GitHub

              </p>

            </div>

            <div className="project-buttons">

              <a
                href="https://lnkd.in/dAiDy2hQ"
                target="_blank"
                rel="noreferrer"
              >

                <button className="github-project-btn">

                  GitHub

                </button>

              </a>

            </div>

          </div>

        </div>

       
                {/* =======================================================
                    WORKFORCE PERFORMANCE PROJECT
        ======================================================== */}

        <div className="project-card">

          <div className="project-image">

            <img
              src={workforceImages[workforceIndex]}
              alt="Workforce Dashboard"
            />

            <button
              className="slider-btn left"
              onClick={prevWorkforce}
            >
              &#10094;
            </button>

            <button
              className="slider-btn right"
              onClick={nextWorkforce}
            >
              &#10095;
            </button>

            <div className="image-counter">
              {workforceIndex + 1} / {workforceImages.length}
            </div>

            <div className="slider-dots">

              {workforceImages.map((_, index) => (

                <span
                  key={index}
                  className={
                    workforceIndex === index
                      ? "dot active"
                      : "dot"
                  }
                  onClick={() =>
                    setWorkforceIndex(index)
                  }
                ></span>

              ))}

            </div>

          </div>

          <div className="project-content">

            <h3>
              Workforce Performance Intelligence Dashboard
            </h3>

            <div className="project-description">

              <h4>🎯 Problem Statement</h4>

              <ul>

                <li>
                  Factory management lacked visibility into
                  workforce productivity, supervisor
                  performance and employee efficiency.
                </li>

              </ul>

              <h4>📊 KPIs Tracked</h4>

              <ul>

                <li>Total Employees</li>

                <li>Average Actual Efficiency</li>

                <li>Average Recorded Efficiency</li>

                <li>Efficiency Gap Analysis</li>

              </ul>

              <h4>💡 Major Insights</h4>

              <ul>

                <li>
                  Productivity dropped during May–July.
                </li>

                <li>
                  Saturday showed the highest efficiency.
                </li>

                <li>
                  Identified Top & Bottom performers for
                  targeted training.
                </li>

                <li>
                  192K+ records were marked "Not Checked",
                  highlighting data quality issues.
                </li>

                <li>
                  Supervisor performance directly impacted
                  workforce productivity.
                </li>

              </ul>

              <h4>🚀 Business Impact</h4>

              <ul>

                <li>
                  Suggested seasonal recovery strategy.
                </li>

                <li>
                  Recommended mentorship model.
                </li>

                <li>
                  Training plan for low performers.
                </li>

                <li>
                  Data recording standardization.
                </li>

              </ul>

              <h4>🛠 Tools Used</h4>

              <p>

                Excel • SQL • Power BI • DAX

              </p>

            </div>

            <div className="project-buttons">

              <a
                href="https://lnkd.in/dHvy3dv4"
                target="_blank"
                rel="noreferrer"
              >

                <button className="github-project-btn">

                  GitHub

                </button>

              </a>

            </div>

          </div>

        </div>





        {/* =======================================================
                    AI WORKFORCE PROJECT
        ======================================================== */}

        <div className="project-card">

          <div className="project-image">

            <img
              src={aiImages[aiIndex]}
              alt="AI Workforce Dashboard"
            />

            <button
              className="slider-btn left"
              onClick={prevAI}
            >
              &#10094;
            </button>

            <button
              className="slider-btn right"
              onClick={nextAI}
            >
              &#10095;
            </button>

            <div className="image-counter">
              {aiIndex + 1} / {aiImages.length}
            </div>

            <div className="slider-dots">

              {aiImages.map((_, index) => (

                <span
                  key={index}
                  className={
                    aiIndex === index
                      ? "dot active"
                      : "dot"
                  }
                  onClick={() =>
                    setAiIndex(index)
                  }
                ></span>

              ))}

            </div>

          </div>

          <div className="project-content">

            <h3>
              AI Workforce Intelligence Dashboard
            </h3>

            <div className="project-description">

              <h4>🎯 Problem Statement</h4>

              <ul>

                <li>
                  Analyze how Artificial Intelligence
                  will impact industries, job roles,
                  salaries and future workforce demand.
                </li>

              </ul>

              <h4>📊 Analysis</h4>

              <ul>

                <li>
                  Evaluated 3,000 workforce records.
                </li>

                <li>
                  AI Replacement Risk analysis.
                </li>

                <li>
                  Future Demand Score analysis.
                </li>

                <li>
                  Salary & Experience correlation.
                </li>

              </ul>

              <h4>💡 Key Insights</h4>

              <ul>

                <li>
                  Average AI Risk: 50.3%
                </li>

                <li>
                  Future Demand Score: 60.1%
                </li>

                <li>
                  Software Developer showed highest
                  future demand.
                </li>

                <li>
                  Finance & Government sectors showed
                  higher AI replacement risk.
                </li>

                <li>
                  Strong positive correlation between
                  Experience and Salary.
                </li>

              </ul>

              <h4>🛠 Skills Demonstrated</h4>

              <ul>

                <li>SQL Query Writing</li>

                <li>Power BI Dashboard</li>

                <li>Statistics</li>

                <li>Data Visualization</li>

                <li>Business Intelligence</li>

                <li>Data Storytelling</li>

              </ul>

              <h4>🛠 Tools Used</h4>

              <p>

                MySQL • Power BI • Excel • Statistics

              </p>

            </div>

            <div className="project-buttons">

              <a
                href="https://lnkd.in/dA_Y8AQx"
                target="_blank"
                rel="noreferrer"
              >

                <button className="github-project-btn">

                  GitHub

                </button>

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Projects;