import "./Experience.css";

type ExperienceItem = {
  role: string;
  company: string;
  date: string;
  tags: string[];
  bullets: string[];
  link?: string;
  linkText?: string;
  logo?: string;
  logoAlt?: string;
};

const experiences: ExperienceItem[] = [
  {
    role: "Quality Control Tester (Co-op)",
    company: "Government of Canada - RCMP",
    date: "May 2024 - April 2025",
    tags: ["QA Testing", "Azure DevOps", "Regression Testing", "Defect Tracking"],
    logo: "/images/logos/rcmp-logo.webp",
    logoAlt: "RCMP logo",
    bullets: [
      "Executed manual, smoke, regression, and functional test cases for a government platform.",
      "Reported 70+ defects in Azure DevOps with clear reproduction steps, expected results, and actual results.",
      "Tested dashboard features, user workflows, and high-priority application areas.",
      "Collaborated with developers and QA team members during release testing and defect validation.",
      "Created onboarding documentation and supported a junior QA co-op.",
    ],
  },
  {
    role: "Freelance Web Developer / Application Support",
    company: "Grateful Living Care Services Inc. & Design Typist",
    date: "May 2026 – Present",
    tags: ["Next.js", "Vercel", "Responsive Design", "Application Support", "Functional Testing"],
    link: "https://tray0019-gratefulliving.vercel.app",
    linkText: "View Grateful Living staging site",
    bullets: [
      "Redeveloped a WordPress website into a custom Next.js application.",
      "Built responsive layouts, interactive UI components, forms, and client-requested updates.",
      "Deployed staging versions through Vercel for client review and feedback.",
      "Troubleshot layout, responsiveness, performance, and deployment issues using browser developer tools.",
      "Collaborated with Design Typist on development support and functional testing for a management and administration web application.",
      "Investigated and reproduced application issues, documented defects, and validated fixes.",
    ],
  },
];

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-content">
        <h2 className="section-title">Professional experience</h2>

        <div className="experience-list">
          {experiences.map((experience) => (
            <article className="experience-card" key={experience.role}>
              <div className="experience-header">
                <div className="experience-main-info">
                  <div className="experience-title-row">
                    <h3>{experience.role}</h3>
                    <span className="experience-date">{experience.date}</span>
                  </div>

                  <p>{experience.company}</p>
                </div>

                {experience.logo && (
                  <img
                    src={experience.logo}
                    alt={experience.logoAlt}
                    className="experience-logo"
                  />
                )}
              </div>

              <div className="experience-tags">
                {experience.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {experience.link && (
                <a
                  href={experience.link}
                  target="_blank"
                  rel="noreferrer"
                  className="experience-link"
                >
                  {experience.linkText}
                </a>
              )}

              <ul>
                {experience.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;