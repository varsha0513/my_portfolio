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
      <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="about-photo" aria-hidden={false}>
          <img src={profilePic} alt="Varsha portrait" />
        </div>

        <div className="about-content">
          <h1>Description</h1>

          <div className="bio">
            <h2>About Me</h2>
            <p>
              I'm deeply interested in cognition, technology, and education. I'm curious about human behaviors like language, human-centered design, and effective special education methods. My passion for these diverse yet interconnected fields led me to pursue User Experience.
            </p>
            <p>
              As a teacher, I often had to make and adjust learning programs for students with special needs — in other words, I designed their first experiences in education. That experience made me curious about how focusing on the user can greatly improve any product or experience.
            </p>
            <p>
              I started in UX with a part-time fundamentals course. Entranced by its creative aspects, I committed to full-time study in Human-Computer Interaction. Years later, I'm still designing impactful work.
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
