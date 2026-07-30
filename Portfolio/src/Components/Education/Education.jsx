import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';
import './Education.css';

const EDUCATION = [
  {
    degree: 'B.Tech in AIML',
    college: 'MS Ramaiah University Of Applied Sciences',
    year: '2025 — 2029',
    achievements: [
      'Graduated with First Class Honors',
      'Led the college coding club, organizing workshops on web development',
      'Built a final-year project on a Java Spring Boot inventory management system',
    ],
  },
  {
    degree: 'Pre-University (PCMC)',
    college: 'KMR PU College',
    year: '2023 — 2025',
    achievements: [
      'Scored in the top 5% of the batch',
      'Active participant in science and technology exhibitions',
    ],
  },
];

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <p className="eyebrow">Education</p>
        <h2 className="section-heading">Academic background</h2>
        <p className="section-sub">The foundation that shaped how I think about engineering.</p>

        <div className="edu-timeline">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.degree}
              className="edu-card card-surface"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className="edu-icon"><FiBookOpen /></div>
              <div className="edu-content">
                <span className="tag">{edu.year}</span>
                <h3>{edu.degree}</h3>
                <h4>{edu.college}</h4>
                <ul>
                  {edu.achievements.map((a, ai) => (
                    <li key={ai}>{a}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
