import "./TechStacks.css";

type TechStack = {
  category: string;
  items: string[];
};

const techStack: TechStack[] = [
  { category: "Testing & QA", items: ["Manual Testing", "Regression Testing", "Postman", "Selenium", "JUnit", "Mockito", "Azure DevOps", "Chrome DevTools"] },
  { category: "Frontend & Mobile", items: ["React", "React Native", "Expo", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { category: "Backend", items: ["Java", "Python", "Spring Boot", "Spring Data JPA", "Spring Security", "REST APIs", "OAuth 2.0"] },
  { category: "Databases", items: ["MySQL", "Oracle", "SQL Server", "SQL", "Hibernate / JPA", "Relational Design"] },
  { category: "Deployment & Publishing", items: ["Railway", "Vercel", "Cloudflare", "Expo EAS", "App Store Connect", "Google Play Console"] },
  { category: "Development Tools", items: ["Git", "GitHub", "IntelliJ IDEA", "VS Code", "MySQL Workbench", "Linux"] },
];

function TechStacks() {
  return (
    <section className="tech-stack-section" id="tech-stacks" aria-labelledby="skills-title">
      <div className="tech-stack-content">
        <h2 className="section-title" id="skills-title">Technical skills</h2>
        <div className="tech-stack-grid">
          {techStack.map((stack) => (
            <article className="tech-card" key={stack.category}>
              <h3>{stack.category}</h3>
              <div className="tech-tags">
                {stack.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStacks;
