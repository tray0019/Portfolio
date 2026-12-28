import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <p className="hero-kicker">Ottawa, Ontario · Open to opportunities</p>
      <h1 id="hero-title">Rustom Trayvilla</h1>
      <h2>Software QA &amp; Application Development</h2>
      <p className="hero-description">
        Computer Programming graduate with one year of professional software
        testing experience at the RCMP. I also build, test, and deploy web and
        mobile applications, with hands-on experience in APIs, databases,
        troubleshooting, and app publishing.
      </p>
      <div className="hero-links">
        <a className="hero-primary-link" href="#projects">View projects</a>
        <a href="mailto:rtrayv@gmail.com">Contact me</a>
      </div>
      <div className="hero-highlights" aria-label="Professional highlights">
        <div><strong>1 year</strong><span>Government QA experience</span></div>
        <div><strong>70+</strong><span>Defects reported at the RCMP</span></div>
        <div><strong>iOS &amp; Android</strong><span>Published mobile app</span></div>
      </div>
    </section>
  );
}

export default Hero;
