import React from 'react';

interface Skill {
  name: string;
  symbol: string;
  category: string;
}

const skills: Skill[] = [
  { name: 'Python', symbol: '🐍', category: 'Language' },
  { name: 'Java', symbol: '☕', category: 'Language' },
  { name: 'C', symbol: '⚙️', category: 'Language' },
  { name: 'Flask', symbol: '🧪', category: 'Framework' },
  { name: 'FastAPI', symbol: '⚡', category: 'Framework' },
  { name: 'React', symbol: '⚛️', category: 'Framework' },
  { name: 'Node.js', symbol: '🟢', category: 'Framework' },
  { name: 'Git/GitHub', symbol: '🐙', category: 'Tools' },
  { name: 'HTML', symbol: '🌐', category: 'Frontend' },
  { name: 'CSS', symbol: '🎨', category: 'Frontend' },
  { name: 'Bootstrap', symbol: '📦', category: 'Frontend' },
  { name: 'Computer Vision & OCR', symbol: '👁️', category: 'Specialization' },
];

const Skills: React.FC = () => {
  const categories = ['Language', 'Framework', 'Frontend', 'Tools', 'Specialization'];
  
  return (
    <section className="skills-section" id="skills" aria-label="Skills">
      <div className="skills-container">
        <h1>Skills & Expertise</h1>
        <p className="skills-subtitle">Technologies and tools I work with</p>
        
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div className="skill-card" key={i}>
              <div className="skill-icon">{skill.symbol}</div>
              <div className="skill-name">{skill.name}</div>
              <div className="skill-category">{skill.category}</div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <h2>Core Competencies</h2>
          <ul className="competencies-list">
            <li>Full-stack Development with Python, Java, and JavaScript</li>
            <li>Web Framework expertise: Flask, FastAPI, React, and Node.js</li>
            <li>Frontend Development: HTML, CSS, Bootstrap responsive design</li>
            <li>Version Control and Collaboration with Git/GitHub</li>
            <li>Specialized in Computer Vision and OCR technologies</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
