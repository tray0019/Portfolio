import "./NavBar.css";

function NavBar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-contact">
        <a className="navbar-brand" href="#home">Rustom Trayvilla</a>
      </div>
      <div className="navbar-links">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#tech-stacks">Skills</a>
        <a href="https://www.linkedin.com/in/rustom-trayvilla/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:rtrayv@gmail.com">Email</a>
      </div>
    </nav>
  );
}

export default NavBar;
