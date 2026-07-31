function Projects() {
  const projects = [
    {
      title: "Library Management System",
      description: "A PHP and MySQL system for managing books.",
    },
    {
      title: "Vibe Chat",
      description: "A real-time chat application built with PHP.",
    },
    {
      title: "Portfolio Website",
      description: "My personal portfolio built with React.",
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>

        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;