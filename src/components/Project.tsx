import { useState } from "react";
import "./Project.css";

type ProjectImage = {
  src: string;
  alt: string;
};

type ProjectPreview = {
  title: string;
  description: string;
  images: ProjectImage[];
};

type ProjectInfo = {
  name: string;
  status: string;
  context: string;
  description: string;
  highlights: string[];
  technologies: string[];
  links?: { label: string; url: string }[];
};

const projects: ProjectInfo[] = [
  {
    name: "Scrolora",
    status: "Published on iOS & Android",
    context: "Personal project",
    description: "An educational mobile app that makes everyday scrolling more productive through short lessons, interesting facts, and interactive quizzes across science, history, technology, and other topics.",
    highlights: [
      "Swipeable learning feed, personalized interests, bookmarks, and quizzes.",
      "Account authentication, synchronized preferences, and optional lesson reminders.",
      "Mobile publishing and maintenance on the App Store and Google Play.",
    ],
    technologies: ["React Native", "Expo", "MySQL", "Railway", "Cloudflare"],
    links: [
      { label: "App Store", url: "https://apps.apple.com/ca/app/scrolora-daily-learning/id6830281024" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.scrolora.app" },
    ],
  },
  {
    name: "Raffit",
    status: "In development",
    context: "Client project",
    description: "A fitness coaching and workout management application for personal trainers, clients, fitness organizations, and independent users. Coaches can plan training and monitor client progress while users manage their own workouts.",
    highlights: [
      "Coach and client roles, custom exercises, workout programs, and scheduling.",
      "Live workout logging, exercise performance, rest timers, and progress tracking.",
      "Iterative development and testing based on client requirements and feedback.",
    ],
    technologies: ["React Native", "Expo", "Java", "Spring Boot", "MySQL", "Railway"],
  },
  {
    name: "Global Legends Progress Tracker",
    status: "Local development",
    context: "Personal project · Previously deployed publicly",
    description: "A full-stack social goal-tracking app that helps users maintain consistency, track progress, and stay accountable through activity feeds, social interactions, and leaderboard-based motivation.",
    highlights: [
      "Goal creation, editing, daily progress entries, and activity history.",
      "User profiles, followers, reactions, and leaderboard gamification.",
      "Google OAuth, protected routes, REST API integration, and database relationships.",
    ],
    technologies: ["Java", "Spring Boot", "Spring Security", "MySQL", "React", "React Native", "REST APIs"],
  },
];

const projectPreviews: ProjectPreview[] = [
  {
    title: "Dashboard / Home",
    description: "View goals, progress, and activity in one place.",
    images: [{ src: "/images/dashboard-preview.png", alt: "Global Legends dashboard" }],
  },
  {
    title: "Goal Management",
    description: "Create, edit, delete, and manage personal goals.",
    images: [{ src: "/images/goal-details-preview.png", alt: "Global Legends goal details screen" }],
  },
  {
    title: "Progress Entries",
    description: "Add progress updates, validate entry limits, and review completion history.",
    images: [{ src: "/images/progress-update-preview.png", alt: "Global Legends progress update screen" }],
  },
  {
    title: "Mobile Version",
    description: "A React Native mobile preview of the goal-tracking experience.",
    images: [{ src: "/images/react-native-preview.png", alt: "Global Legends React Native mobile preview" }],
  },
];

function ProjectDetails({ project }: { project: ProjectInfo }) {
  return (
    <>
      <div className="project-meta">
        <span className={project.links ? "project-status project-status-live" : "project-status"}>{project.status}</span>
        <span>{project.context}</span>
      </div>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <ul className="project-highlights">
        {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
      </ul>
      <div className="project-tags" aria-label="Technologies">
        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
      {project.links && (
        <div className="project-links">
          {project.links.map((link, index) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer"
              className={index === 0 ? "project-primary-link" : "project-secondary-link"}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function ProjectGallery() {
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);
  const activePreview = projectPreviews[activePreviewIndex];

  return (
    <div className="project-layout" aria-label="Global Legends project screenshots">
      <div className="project-preview-card">
        <div className="project-image-scroll">
          {activePreview.images.map((image) => (
            <div className="project-image-card" key={image.src}>
              <img src={image.src} alt={image.alt} className="project-image" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <div className="project-content">
        <p className="project-counter" aria-live="polite">{activePreviewIndex + 1} / {projectPreviews.length}</p>
        <h4>{activePreview.title}</h4>
        <p>{activePreview.description}</p>
        <div className="project-controls">
          <button type="button" onClick={() => setActivePreviewIndex((index) => (index + projectPreviews.length - 1) % projectPreviews.length)}>
            Previous
          </button>
          <button type="button" onClick={() => setActivePreviewIndex((index) => (index + 1) % projectPreviews.length)}>
            Next
          </button>
        </div>
        <div className="project-dots">
          {projectPreviews.map((preview, index) => (
            <button key={preview.title} type="button"
              className={index === activePreviewIndex ? "active" : ""}
              onClick={() => setActivePreviewIndex(index)}
              aria-label={`Show ${preview.title}`}
              aria-pressed={index === activePreviewIndex} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Project() {
  return (
    <section className="project-section" id="projects" aria-labelledby="projects-title">
      <div className="project-container">
        <h2 className="section-title" id="projects-title">Featured projects</h2>
        <div className="project-grid">
          <article className="project-card project-card-featured">
            <div className="project-featured-details">
              <ProjectDetails project={projects[0]} />
            </div>
            <figure className="project-store-previews">
              <div className="project-store-images">
                <img src="/images/scrolora/lesson.webp" alt="Scrolora App Store preview of a visual science lesson" width="300" height="652" loading="lazy" />
                <img src="/images/scrolora/quiz.webp" alt="Scrolora App Store preview of a multiple-choice quiz" width="300" height="652" loading="lazy" />
              </div>
              <figcaption>Scrolora App Store previews</figcaption>
            </figure>
          </article>
          <article className="project-card">
            <ProjectDetails project={projects[1]} />
          </article>
        </div>

        <article className="project-card project-card-wide">
          <ProjectDetails project={projects[2]} />
          <ProjectGallery />
        </article>
      </div>
    </section>
  );
}

export default Project;
