function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
        <h2 className="logo">MyPortfolio</h2>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;