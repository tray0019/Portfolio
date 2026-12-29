import "./AboutMe.css";

const capabilities = [
  {
    title: "Quality assurance",
    description: "Functional, smoke, and regression testing; defect investigation and reporting; API validation with Postman; and hands-on practice with JUnit, Mockito, and Selenium.",
  },
  {
    title: "Application development",
    description: "Web and mobile development using React, React Native, Next.js, Java, and Spring Boot. I use AI-assisted tools while working through application logic, databases, integrations, and debugging.",
  },
  {
    title: "Deployment & troubleshooting",
    description: "Version control with Git and GitHub, cloud deployment with Vercel and Railway, and mobile build and release workflows using Expo EAS.",
  },
];

function AboutMe() {
  return (
    <section className="about-me" aria-labelledby="capabilities-title">
      <div className="about-me-content">
        <h2 className="section-title" id="capabilities-title">What I do</h2>
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article className="capability-card" key={capability.title}>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
