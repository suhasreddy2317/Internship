import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import './Projects.css';

const FILTERS = ['All', 'React', 'Java', 'JavaScript'];

const PROJECTS = [
  {
    title: 'ShopSphere E-Commerce Platform',
    description:
      'A full-featured e-commerce storefront with cart, checkout, and an admin dashboard for managing inventory and orders.',
    tags: ['React', 'Redux', 'Node.js', 'MongoDB'],
    category: 'React',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #2563EB, #06B6D4)',
  },
  {
    title: 'TaskFlow — Project Management Suite',
    description:
      'A Java Spring Boot + React kanban-style task manager with role-based access, real-time updates, and analytics.',
    tags: ['Java', 'Spring Boot', 'React', 'MySQL'],
    category: 'Java',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #7C3AED, #2563EB)',
  },
  {
    title: 'WeatherNow Dashboard',
    description:
      'A responsive weather dashboard consuming a public API, with animated forecasts and saved locations.',
    tags: ['JavaScript', 'CSS3', 'REST API'],
    category: 'JavaScript',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #06B6D4, #7C3AED)',
  },
  {
    title: 'DevConnect Social Platform',
    description:
      'A social network for developers to share projects, with a Java backend, JWT auth, and a React front end.',
    tags: ['React', 'Java', 'Spring Boot', 'MySQL'],
    category: 'Java',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #2563EB, #7C3AED)',
  },
  {
    title: 'BudgetBuddy Finance Tracker',
    description:
      'A personal finance tracker with charts, budget goals, and CSV import, built with React and Recharts.',
    tags: ['React', 'JavaScript', 'Chart.js'],
    category: 'React',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #06B6D4, #2563EB)',
  },
  {
    title: 'QuizMaster Interactive Quiz App',
    description:
      'A timed quiz application with score tracking and leaderboard, built using vanilla JavaScript and local storage.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    category: 'JavaScript',
    demo: '#',
    code: '#',
    gradient: 'linear-gradient(135deg, #7C3AED, #06B6D4)',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <p className="eyebrow">Projects</p>
        <h2 className="section-heading">Things I&apos;ve built</h2>
        <p className="section-sub">
          A selection of projects that show how I approach product thinking, UI craft, and
          backend architecture.
        </p>

        <div className="project-filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.title}
                className="project-card card-surface"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
              >
                <div className="project-image" style={{ background: project.gradient }}>
                  <div className="project-overlay">
                    <a href={project.demo} className="project-overlay-btn" aria-label="Live demo">
                      <FiExternalLink /> Live Demo
                    </a>
                    <a href={project.code} className="project-overlay-btn" aria-label="Source code">
                      <FiGithub /> GitHub
                    </a>
                  </div>
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
