function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "PHP",
    "MySQL",
    "Git",
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Skills</h2>

        <div className="skills">
          {skills.map((skill) => (
            <div className="skill" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;