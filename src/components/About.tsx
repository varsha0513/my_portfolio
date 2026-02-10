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
    dateLabel: 'Now',
    title: 'Visa',
    subtitle: '(Since 2021)',
    description:
      'As a UX Designer at Visa, I create user-centric payment experiences, including wireframes, prototypes, and shipped designs. I collaborate with product owners, engineers, design and business strategists to refine designs and deliver user-first products.'
  },
  {
    dateLabel: 'Feb 2024',
    title: 'Nielsen Norman Group',
    subtitle: '',
    description:
      "Completed a series of NN/g courses including 'Storytelling to Present UX Work', 'Lean UX and Agile', and 'Becoming a UX Strategist'. UX Certification ID: 1081080."
  },
  {
    dateLabel: 'Oct 2023',
    title: 'Design Patent',
    subtitle: 'Granted June 7, 2023',
    description:
      'Named inventor on a design patent: Display Screen Or Portion Thereof Displaying A Graphical User Interface For Financial Transactions (Patent No. 015024072-0001).'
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
            <h2>Here’s what I’ve been up to</h2>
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
    </section>
  );
};

export default About;
