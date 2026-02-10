import React, { useEffect, useRef } from 'react';
import profilePic from '../assets/IMG_20240317_191015_134.jpg';

interface TimelineItem {
  dateLabel: string;
  title: string;
  subtitle?: string;
  description: string;
}

const timeline: TimelineItem[] = [
  {
    dateLabel: 'Currently',
    title: 'Karunya Institute of Technology and Science',
    subtitle: 'Pre-Final Year (3rd Year) - B.Tech AI & Data Science',
    description:
      'Currently pursuing final stages of B.Tech degree with focus on advanced machine learning, deep learning projects, and artificial intelligence applications. Actively gaining industry experience through internships.'
  },
  {
    dateLabel: 'Jun-Jul 2025',
    title: 'IBM',
    subtitle: 'AI & Cloud Computing Internship',
    description:
      'Worked with various IBM cloud platforms and gained practical hands-on experience in cloud computing. Completed real-world projects deploying AI solutions on cloud infrastructure.'
  },
  {
    dateLabel: 'May-Jun 2025',
    title: 'VaultofCodes',
    subtitle: 'AI & Prompt Engineering Internship',
    description:
      'Learned structured prompt writing techniques for creative and complex tasks. Explored how different prompt styles affect outputs and improved ability to design prompts for concept explanation and automation.'
  },
  {
    dateLabel: 'May-Jun 2024',
    title: 'Nandha Infotech',
    subtitle: 'Data Science Internship',
    description:
      'Gained hands-on experience in image classification using CNN/ResNet for pest vs disease leaf detection. Learned model training, dataset handling, and improved team collaboration through real project workflow.'
  },
  {
    dateLabel: 'Jul 2023',
    title: 'Karunya Institute of Technology and Science',
    subtitle: 'B.Tech in AI and Data Science',
    description:
      'Joined as a B.Tech student specializing in Artificial Intelligence and Data Science. Currently pursuing coursework in machine learning, deep learning, and data analytics.'
  },
  {
    dateLabel: '2023',
    title: 'Velammal Bodhi Campus',
    subtitle: 'Senior Secondary School - 86.7%',
    description:
      'Completed senior secondary school board examination with 86.7% at Velammal Bodhi Campus, Thanjavur. Strong foundation in academics with focus on science and mathematics.'
  }
];

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll('.timeline-item')) as HTMLElement[];
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.intersectionRatio > 0.55) {
            // mark this as active, unmark siblings
            items.forEach((it) => it.classList.remove('active'));
            el.classList.add('active');
          } else {
            el.classList.remove('active');
          }
        });
      },
      {
        root: root,
        rootMargin: '0px 0px -40% 0px',
        threshold: [0.55]
      }
    );

    items.forEach((it) => observer.observe(it));

    // set first item active initially
    items[0].classList.add('active');

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className={`about-section`} id="about" aria-label="Description">
      <div className="about-main-content">
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2.5rem', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
          <div className="about-photo" aria-hidden={false}>
            <img src={profilePic} alt="Varsha portrait" />
          </div>

          <div className="about-content">
            <h1>Description</h1>

            <div className="bio">
              <h2>About Me</h2>
              <p>
                Motivated and detail-oriented B.Tech student specializing in Artificial Intelligence and Data Science, with a passion for solving real-world problems through intelligent systems and data-driven insights. I aim to build innovative solutions using machine learning, deep learning, and data analytics while continuously enhancing my technical and analytical skills.
              </p>
              <p>
                My goal is to contribute meaningfully to dynamic organizations by combining the power of AI and data science to drive impactful decision-making and automation.
              </p>
            </div>

            <div className="timeline">
              <h2>Here's what I've been up to</h2>
              {timeline.map((item, i) => (
                <div className="timeline-item" key={i}>
                  <div className="timeline-date">{item.dateLabel}</div>
                  <div className="timeline-content">
                    <h3>{item.title}</h3>
                    {item.subtitle && <p className="company">{item.subtitle}</p>}
                    <p className="description">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-links">
              <h3>Tools I use</h3>
              <ul>
                <li>Figma</li>
                <li>Sketch</li>
                <li>Adobe XD</li>
                <li>React / TypeScript</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="about-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Varsha Nadarajan</h4>
            <p>B.Tech in AI & Data Science | Pre-Final Year</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#work">Work</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://github.com/varsha0513" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/varsha-nadarajan/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="mailto:varshahirthic123@gmail.com">Email</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Varsha Nadarajan. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
};

export default About;
