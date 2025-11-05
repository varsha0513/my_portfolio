import React, { useState } from 'react';
import sampleImg from '../assets/react.svg';

interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image?: string;
}

const projects: Project[] = [
  { title: 'Design System Playground', description: 'A component-driven design system built with React and TypeScript.', tags: ['React', 'TypeScript', 'Design Systems'], link: '#', image: sampleImg },
  { title: 'Realtime Collaboration App', description: 'Collaborative editor with live cursors and presence.', tags: ['Node.js', 'WebSockets'], link: '#', image: sampleImg },
  { title: 'Data Explorer', description: 'Interactive dashboards and performant front-end rendering.', tags: ['D3', 'Performance'], link: '#', image: sampleImg },
  { title: 'Accessibility Audit', description: 'Accessibility-first refactor for a large web product.', tags: ['a11y', 'UX'], link: '#', image: sampleImg },
  { title: 'Performance Toolkit', description: 'Tools and techniques for measuring and improving performance.', tags: ['Performance', 'Tools'], link: '#', image: sampleImg },
  { title: 'Onboarding Flow', description: 'Redesigned onboarding that increased activation.', tags: ['UX', 'Product'], link: '#', image: sampleImg }
];

const Work: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, 4);

  return (
    <main id="work" className="work-section" aria-label="Work">
      <div className="work-hero">
        <div className="work-hero-content">
          <h1>Selected Work</h1>
          <p className="work-intro">A selection of projects — click any to view details. You can view all projects below.</p>
        </div>
        <div className="work-hero-figure">
          <img src={sampleImg} alt="Featured" />
        </div>
      </div>

      <section className="projects-grid">
        {visible.map((project, index) => (
          <article key={index} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">View project →</a>
              )}
            </div>
          </article>
        ))}
      </section>

      <div className="more-work">
        <button className="view-all-button" onClick={() => setShowAll((s) => !s)}>
          {showAll ? 'Show fewer projects' : 'View all projects'}
        </button>
      </div>
    </main>
  );
};

export default Work;
