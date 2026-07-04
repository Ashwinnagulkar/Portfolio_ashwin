import "./AIAssistant.css";
import { useState } from "react";

function AIAssistant() {
  const [answer, setAnswer] = useState(null);
  const [thinking, setThinking] = useState(false);

  const responses = {
    projects: {
      title: "📂 Featured Data Analytics Projects",

      description:
        "I have built three end-to-end Data Analytics projects that demonstrate my ability to solve real business problems using SQL, Power BI, Excel, DAX, Statistics, and Data Storytelling. These projects cover Business Intelligence, Sales Analytics, Workforce Analytics, KPI Reporting, Dashboard Development, and Decision Making.",

      bullets: [
        "🏭 Workforce Performance Intelligence Dashboard",

        "🍕 Pizza Sales Analysis Dashboard",

        "🤖 AI Workforce Intelligence Dashboard",

        "📊 Analyzed more than 425,000+ records across different datasets.",

        "📈 Designed multiple interactive Power BI dashboards with KPIs, slicers, drill-through pages, bookmarks, and business insights.",

        "🗄 Built optimized SQL queries for KPI calculations, aggregations, filtering, joins, and reporting.",

        "📉 Created meaningful visualizations that help management monitor business performance and improve decision making.",

        "💡 Every project focuses on solving a real business problem instead of simply building dashboards."
      ]
    },

    skills: {
      title: "🛠 Technical Skills",

      description:
        "My technical skill set focuses on Data Analytics, Business Intelligence, Reporting, Dashboard Development, SQL, and Data Visualization.",

      bullets: [
        "🗄 SQL / MySQL",

        "📊 Power BI",

        "📈 Microsoft Excel",

        "⚡ DAX",

        "🔄 Power Query",

        "🐍 Python",

        "📉 Statistics",

        "🤖 Prompt Engineering",

        "🧹 Data Cleaning",

        "📋 Data Preparation",

        "📊 Dashboard Development",

        "📈 KPI Development",

        "📖 Data Storytelling",

        "🏢 Business Intelligence",

        "🗃 Data Modeling (Star Schema)",

        "📌 Analytical Thinking"
      ]
    },

    workforce: {
      title: "🏭 Workforce Performance Intelligence Dashboard",

      description:
        "An end-to-end Business Intelligence solution developed to monitor workforce productivity, employee efficiency, supervisor performance, and operational trends by converting raw workforce data into meaningful business insights.",

      bullets: [
        "📌 Problem Statement: Factory management lacked a centralized dashboard to monitor employee productivity, operational efficiency, supervisor performance, and workforce trends.",

        "📊 Cleaned, transformed, and analyzed more than 400,000 workforce records.",

        "🗄 Designed a SQL Star Schema using Fact and Dimension tables for optimized reporting.",

        "📈 Developed multiple Power BI dashboards including Executive Overview, Leadership Performance, Workforce Analytics Center, and Database Relationship Model.",

        "📉 Identified productivity decline between May and July using trend analysis.",

        "👨‍💼 Evaluated supervisor effectiveness and measured its impact on employee efficiency.",

        "⚠ Detected over 192,000 operational events marked as 'Not Checked', highlighting major data quality issues.",

        "🏆 Identified top-performing and low-performing employees to support training decisions.",

        "💡 Suggested mentorship programs, seasonal planning strategies, and standardized data recording processes.",

        "🛠 Tools Used: Excel, SQL, Power BI, DAX, Power Query."
      ]
    },
        pizza: {
      title: "🍕 Pizza Sales Analysis Dashboard",

      description:
        "A complete Sales Analytics project developed using SQL and Power BI to transform raw sales data into meaningful business insights. The dashboard helps management understand customer purchasing behavior, monitor sales performance, and improve business decisions.",

      bullets: [
        "📌 Problem Statement: Analyze one year of pizza sales data to identify revenue trends, customer preferences, and product performance.",

        "📊 Analyzed 21,350 customer orders using SQL and Power BI.",

        "💰 Calculated key KPIs including Total Revenue, Average Order Value, Total Orders, Total Pizzas Sold, and Average Pizzas per Order.",

        "📅 Created Daily and Monthly Sales Trend dashboards to identify seasonal demand.",

        "🕒 Identified peak sales hours and busiest business days to support staffing decisions.",

        "🍕 Discovered Top 5 Best Selling and Bottom 5 Worst Selling pizzas based on Revenue and Quantity Sold.",

        "📦 Analyzed Pizza Category and Pizza Size contribution to total revenue.",

        "📈 Built interactive Power BI dashboards using KPI Cards, Charts, Filters, and Slicers.",

        "💡 Recommended inventory optimization and menu improvements based on sales performance.",

        "🛠 Tools Used: SQL, Power BI, Excel."
      ]
    },

    ai: {
      title: "🤖 AI Workforce Intelligence Dashboard",

      description:
        "A Business Intelligence project focused on analyzing the future impact of Artificial Intelligence on jobs, industries, salaries, and workforce demand using SQL, Power BI, Excel, and Statistics.",

      bullets: [
        "📌 Problem Statement: Understand how AI adoption may affect different industries, job roles, salaries, and future career demand.",

        "📊 Analyzed approximately 3,000 workforce records from multiple industries.",

        "🤖 Evaluated AI Replacement Risk and Future Demand Score for various job roles.",

        "💼 Identified Software Developer as one of the highest future-demand careers.",

        "🏦 Finance and Government sectors showed comparatively higher AI replacement risk.",

        "📈 Performed statistical correlation analysis between Salary & Experience and AI Risk & Future Demand.",

        "📊 Developed interactive dashboards with KPIs, slicers, drill-down reports, and business insights.",

        "💡 Identified emerging opportunities in AI, Data Analytics, Software Development, and Cybersecurity.",

        "📖 Demonstrated Business Intelligence, Data Storytelling, and Statistical Analysis skills.",

        "🛠 Tools Used: MySQL, Power BI, Excel, Statistics."
      ]
    },

    contact: {
      title: "📞 Contact Information",

      description:
        "Feel free to connect with me regarding Data Analytics opportunities, internships, full-time roles, freelance projects, or collaborations.",

      bullets: [
        "📧 Email: ashwinnagulkar88@gmail.com",

        "📱 Phone: +91 9356524297",

        "💼 LinkedIn: linkedin.com/in/ashwin-nagulkar",

        "🐙 GitHub: github.com/Ashwinnagulkar",

        "📍 Location: Maharashtra, India"
      ]
    }
  };
    const handleQuestion = (e) => {
    const selectedValue = e.target.value;

    if (!selectedValue) {
      setAnswer(null);
      setThinking(false);
      return;
    }

    setThinking(true);
    setAnswer(null);

    setTimeout(() => {
      setThinking(false);
      setAnswer(responses[selectedValue]);
    }, 1200);
  };

  return (
    <section className="ai-section" id="assistant">

      <h2>AI Portfolio Assistant</h2>

      <div className="chat-card">

        {/* Header */}

        <div className="chat-header">

          <div className="status-dot"></div>

          <span>AI Assistant Online</span>

        </div>

        {/* Chat Body */}

        <div className="chat-body">

          <div className="bot-message">

            👋 Hello! I'm <strong>Ashwin's AI Portfolio Assistant.</strong>

            <br /><br />

            I can answer questions about my

            <strong> Projects</strong>,
            <strong> Skills</strong>,
            <strong> SQL</strong>,
            <strong> Power BI</strong>,
            <strong> Dashboards</strong>,
            <strong> Statistics</strong>,
            and
            <strong> Contact Information</strong>.

            <br /><br />

            Choose a question below to explore my portfolio.

          </div>

          {/* Thinking Animation */}

          {thinking && (

            <div className="thinking-box">

              <div className="thinking-text">

                Thinking

              </div>

              <div className="thinking-loader">

                <span></span>

                <span></span>

                <span></span>

              </div>

            </div>

          )}

          {/* Answer Card */}

          {!thinking && answer && (

            <div className="answer-card">

              <h3>{answer.title}</h3>

              <p>{answer.description}</p>

              <ul>

                {answer.bullets.map((item, index) => (

                  <li key={index}>{item}</li>

                ))}

              </ul>

            </div>

          )}

        </div>

        {/* Controls */}

        <div className="chat-controls">

          <select
            defaultValue=""
            onChange={handleQuestion}
          >

            <option value="">

              Select a Question

            </option>

            <option value="projects">

              📂 Tell me about your Projects

            </option>

            <option value="skills">

              🛠 What Technical Skills do you have?

            </option>

            <option value="workforce">

              🏭 Explain Workforce Performance Dashboard

            </option>

            <option value="pizza">

              🍕 Explain Pizza Sales Analysis Dashboard

            </option>

            <option value="ai">

              🤖 Explain AI Workforce Intelligence Dashboard

            </option>

            <option value="contact">

              📞 How can I contact Ashwin?

            </option>

          </select>

        </div>

      </div>

    </section>
  );
}

export default AIAssistant;