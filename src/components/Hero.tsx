import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">

        <div className="hero-text">
          <h1>
            Hi, I'm <span>Dan Leyster Malaque</span>
          </h1>

          <h2>IT Student & Frontend Developer</h2>

          <p>
            Passionate about building clean, responsive, and modern web
            applications using React, TypeScript, PHP, and MySQL.
          </p>

          <a href="#projects" className="btn">
            View My Projects
          </a>
        </div>

        <div className="hero-image">
          <img src={profile} alt="Profile" className="profile-image" />
        </div>

      </div>
    </section>
  );
}

export default Hero;