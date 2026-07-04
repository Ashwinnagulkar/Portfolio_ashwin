import "./Skills.css";

function Skills() {
  const skills = [
    "Python",
    "Power BI",
    "Microsoft Excel",
    "Statistics",
    " Power Query",
    "SQL / MySQL",
    "DAX",
    "Prompt Engineering"
  ];

  return (
    <section className="skills">
      <h2>Skills & Tools</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;