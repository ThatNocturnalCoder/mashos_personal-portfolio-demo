// src/components/AboutManshaOverlay.jsx
import React, { useEffect, useState } from 'react';
import manshaPic from '../assets/mansha3.png';
import './AboutManshaOverlay.css';

const contentData = {
  'About Me': (
  <div
    style={{
      height: '100%',
      padding: '40px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: '14px',
      color: 'cyan',
      textShadow: '0 0 6px cyan',
    }}
  >
    {/* Centered Intro */}
    <div style={{ textAlign: 'center', marginBottom: '30px', lineHeight: '1.8' }}>
      <p>Hey there!<br />
        I’m Mansha Abidi<br />
        I work with web dev stacks and machine learning models<br />
        and I enjoy solving real-world problems through code.<br />
        I’m always exploring new horizons across the tech space.</p>
    </div>

    {/* Left-aligned Highlights */}
    <div style={{ textAlign: 'left', lineHeight: '1.8' }}>
      <p>➤ I am a Computer Science undergrad specializing in AI & ML<br />
         &nbsp;&nbsp;&nbsp;&nbsp;at Amity University, Gwalior.</p>
      <p>➤ Contributor at MLH Open Hack Weeks’25 and GSSoC’25</p>
      <p>➤ Built WishWagon, a Smart Shopping Assistant & TraceIt, a<br />
         &nbsp;&nbsp;&nbsp;&nbsp;Community Lost & Found Platform</p>
      <p>➤ Outside of tech: Space • Books • Badminton</p>
    </div>
  </div>
),
  Education: (
    <div className="info-panel-content">

      <div className="edu-entry">
        <h3>Amity University, Gwalior</h3>
        <p>B.Tech in Computer Science & Engineering (Specialization in AI & ML)</p>
        <p className="edu-year">2023 – 2027</p>
      </div>

      <div className="edu-entry">
        <h3>Harvard University (Online Certifications)</h3>
        <p>Machine Learning and AI with Python — <span className="edu-year">2025</span></p>
        <p>Web Programming with Python and JavaScript — <span className="edu-year">2025</span></p>
      </div>

      <div className="edu-entry">
        <h3>Carmel Convent Sr. Sec. School</h3>
        <p>Class XII (CBSE) — <span className="edu-year">2023</span></p>
        <p>Class X (CBSE) — <span className="edu-year">2021</span></p>
      </div>
    </div>
  ),
  Skills: (
  <div className="info-panel-content skills-panel">
    {Object.entries({
      Backend: ['Java', 'Python', 'C++', 'C', 'Kotlin', 'Node.js', 'Flask'],
      Frontend: ['JavaScript', 'HTML', 'CSS', 'React.js', 'Chart.js', 'Three.js', 'D3.js', 'Tailwind CSS'],
      'AI/ML': [
        'scikit-learn', 'TensorFlow', 'OpenAI', 'spaCy', 'SymPy',
        'BERT', 'Sentence Transformers', 'Tesseract.js', 'OCR',
        'NLP Classification', 'Cosine Similarity', 'TF-IDF'
      ],
      'Frameworks & Libraries': ['Express.js', 'Redux', 'Socket.io', 'JWT', 'bcrypt', 'Mapbox', 'Google Maps API'],
      'Developer Tools': [
        'Git', 'GitHub', 'Vercel', 'Render', 'MySQL',
        'VS Code', 'Postman', 'Figma', 'Framer Motion', 'Firebase', 'MongoDB', 'Linux'
      ],
    }).map(([category, skills]) => (
      <div className="skill-category" key={category}>
        <h3>{category}</h3>
        <div className="badge-group">
          {skills.map(skill => (
            <img
              className="shields-badge"
              key={skill}
              src={`https://img.shields.io/badge/${encodeURIComponent(
                skill
              )}-blue?style=for-the-badge&logo=${skill
                .toLowerCase()
                .replace(/\s|\./g, '')}&logoColor=white`}
              alt={skill}
            />
          ))}
        </div>
      </div>
    ))}
  </div>
),
  Projects: (
  <div className="info-panel-content project-cards">
    {[
      {
        title: 'CogniCalc – AI-Powered Math & Visual Calculator',
        stack: 'React, Flask, SymPy, OpenAI API, Tesseract.js, Three.js',
        bullets: [
          'Parsed natural language queries with SymPy and NLP; solved equations with multi-step logic.',
          'Added OCR-based input and GPT-powered AI tutor for learning assistance.',
          'Visualized graphs using D3.js and Three.js in a modular React UI.',
        ],
        github: 'https://github.com/yourusername/cognicalc',
        date: 'Jun 2025',
      },
      {
        title: 'Public Complaint Prioritization System',
        stack: 'Flask, React, spaCy, scikit-learn, Google Maps API, Chart.js',
        bullets: [
          'Used spaCy and TF-IDF to classify and de-duplicate complaints via NLP.',
          'Designed a dynamic scoring model and real-time dashboard with geo-tagging and charts.',
        ],
        github: 'https://github.com/yourusername/public-complaints',
        date: 'Apr 2025',
      },
      {
        title: 'VaultBuddy – Encrypted Note Locker',
        stack: 'React, Flask, AES-256, JWT, PostgreSQL, bcrypt',
        bullets: [
          'Implemented AES-256 encryption and bcrypt-based auth with JWT sessions.',
          'Added clipboard protection, session timeouts, and password strength checks.',
          'Built a clean, responsive UI with role-based access control for notes.',
        ],
        github: 'https://github.com/yourusername/vaultbuddy',
        date: 'Mar 2025',
      },
      {
        title: 'WishWagon – Smart Shopping Assistant',
        stack: 'React, Firebase, Node.js, OpenAI API, Tesseract.js, Chart.js',
        bullets: [
          'Synced lists in real-time with Firebase; added voice/chat input using Web Speech + OpenAI.',
          'Included receipt OCR, dynamic expense tracking, and budget alerts with custom filters.',
          'Designed animated UI modes and monthly spend visualizations.',
        ],
        github: 'https://github.com/yourusername/wishwagon',
        date: 'Feb 2025',
      },
      {
        title: 'TraceIt – Community Lost & Found Platform',
        stack: 'React, Node.js, Express, MongoDB, BERT, Mapbox, Socket.io',
        bullets: [
          'Matched reports using BERT embeddings and cosine similarity.',
          'Enabled secure real-time messaging and reward system with Socket.io.',
          'Added map-based visual search with filters for time, category, and location.',
        ],
        github: 'https://github.com/yourusername/traceit',
        date: 'Jan 2025',
      },
    ].map((proj, index) => (
      <div className="project-card" key={index}>
        <div className="project-header">
          <h3>{proj.title}</h3>
          <span className="project-date">{proj.date}</span>
        </div>
        <p className="project-stack">{proj.stack}</p>
        <ul className="project-bullets">
          {proj.bullets.map((point, idx) => (
            <li key={idx}>• {point}</li>
          ))}
        </ul>
        <a
          href={proj.github}
          className="github-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
      </div>
    ))}
  </div>
),
  Resume: (
  <div className="info-panel-content resume-panel">
    <iframe
      src="/Resume%20Mansha%20Abidi.pdf#toolbar=1&navpanes=0&scrollbar=1"
      title="Mansha Resume"
      width="100%"
      height="100%"
      style={{
        border: 'none',
        borderRadius: '8px',
        boxShadow: '0 0 10px cyan',
      }}
    />
  </div>
),
  Extracurriculars: (
  <div className="info-panel-content extracurriculars-panel">
    <ul className="extra-list">
      <li>
        <strong>Google Girl Hackathon 2025:</strong> Participated in Google's coding challenge focused on women in tech.
      </li>
      <li>
        <strong>MLH Global Hack Weeks (Apr–Jul 2025):</strong> Participated in monthly global hackathons building projects.
      </li>
      <li>
        <strong>GSSoC’25 Contributor:</strong> Contributor at Girl Script Summer of Code 2025.
      </li>
      <li>
        <strong>She Code Solution 2k25 (AIT Pune):</strong> Finalist in the coding round, selected among top performers across India.
      </li>
      <li>
        <strong>AceHack 4.0 (2025):</strong> Built a collaborative full-stack project during a 36-hour hackathon environment.
      </li>
    </ul>
  </div>
),
  Certificates: (
  <div className="info-panel-content certificates-panel">
    <div className="cert-grid">
      {[
        {
          title: "AI in Healthcare – Stanford Online",
          url: "https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_1"
        },
        {
          title: "Full Stack Bootcamp – Udemy",
          url: "https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_2"
        },
        {
          title: "Ethical Hacking Workshop – AIT Pune",
          url: "https://drive.google.com/uc?export=view&id=YOUR_FILE_ID_3"
        },
        // Add more certificates here
      ].map((cert, i) => (
        <div key={i} className="cert-card">
          <img src={cert.url} alt={cert.title} className="cert-image" />
          <p className="cert-title">{cert.title}</p>
        </div>
      ))}
    </div>
  </div>
),
};

const AboutManshaOverlay = () => {
  const buttons = Object.keys(contentData);
  const [activeSection, setActiveSection] = useState(null);
  const radius = window.innerWidth < 768 ? 100 : 160;
  const yOffsets = [10, 33, 20, -15, -50, -60, -30];
  const origin = { x: -300, y: 0 };

  useEffect(() => {
    buttons.forEach((btn, index) => {
      const angle = (index / (buttons.length - 1)) * Math.PI;
      const x = Math.cos(angle - Math.PI / 2) * radius - 200;
      const y = Math.sin(angle - Math.PI / 2) * radius + yOffsets[index];
      const keyframeName = `dashOut-${index}`;
      const styleTagId = `dash-style-${index}`;
      const keyframes = `@keyframes ${keyframeName} {
        from {
          opacity: 0;
          transform: translate(${origin.x}px, ${origin.y}px);
        }
        to {
          opacity: 1;
          transform: translate(${x}px, ${y}px);
        }
      }`;
      if (!document.getElementById(styleTagId)) {
        const styleTag = document.createElement('style');
        styleTag.id = styleTagId;
        styleTag.innerHTML = keyframes;
        document.head.appendChild(styleTag);
      }
    });
  }, [buttons]);

  return (
    <>
      <div className="about-mansha-overlay" />

      <div className="photo-container">
        <img src={manshaPic} alt="Mansha" className="mansha-image" />
      </div>

      <div className="hud-buttons-container">
        {buttons.map((label, index) => {
          const angle = (index / (buttons.length - 1)) * Math.PI;
          const x = Math.cos(angle - Math.PI / 2) * radius - 200;
          const y = Math.sin(angle - Math.PI / 2) * radius + yOffsets[index];
          const midX = (origin.x + x) / 2;
          const midY = y;
          const keyframeName = `dashOut-${index}`;
          const isActive = activeSection === label;

          return (
            <React.Fragment key={label}>
              <svg
                className="hud-connector-svg"
                style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
              >
                <g transform="translate(0, 100)">
                  <polyline
                    points={`${origin.x},${origin.y} ${midX},${midY} ${x},${y}`}
                    stroke="#00ffff"
                    strokeWidth="2"
                    fill="none"
                  />
                </g>
              </svg>

              <button
                className={`futuristic-hud-button ${isActive ? 'active' : ''}`}
                style={{
                  animationName: keyframeName,
                  animationDelay: `${index * 100}ms`,
                  animationDuration: '500ms',
                  animationFillMode: 'forwards',
                  opacity: 0,
                }}
                onClick={() => setActiveSection(isActive ? null : label)}
              >
                <div className="hud-button-content">
                  <span className="hud-text-label">{label}</span>
                </div>
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {activeSection && (
        <div className="hud-info-panel-fixed">
          <div className="panel-header">
            <span>{activeSection}</span>
            <button onClick={() => setActiveSection(null)}>✕</button>
          </div>
          <div className="panel-content">{contentData[activeSection]}</div>
        </div>
      )}
    </>
  );
};

export default AboutManshaOverlay;
