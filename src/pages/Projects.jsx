import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code, Database, LayoutGrid } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';

const filterCategories = [
  { id: 'all', name: 'All Work' },
  { id: 'fullstack', name: 'Full Stack' },
  { id: 'frontend', name: 'Frontend' },
  { id: 'backend', name: 'Backend' },
];

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Cloud',
    description: 'A full-featured shopping platform with secure Stripe payments, persistent cart state, user profiles, and vendor dashboards.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    category: 'fullstack',
    github: 'https://github.com',
    live: 'https://example.com',
    bgGradient: 'from-blue-650 via-teal-550 to-emerald-500'
  },
  {
    id: 2,
    title: 'Visual Kanban Dashboard',
    description: 'An interactive project management system featuring drag-and-drop lists, animated transitions, team member task assignments, and history logs.',
    tech: ['React.js', 'Framer Motion', 'Tailwind CSS', 'Local Forage'],
    category: 'frontend',
    github: 'https://github.com',
    live: 'https://example.com',
    bgGradient: 'from-purple-600 via-pink-500 to-rose-500'
  },
  {
    id: 3,
    title: 'Real-time Chat Engine',
    description: 'A responsive chat application using Socket.io for messaging, JWT authentication, channels, typing notifications, and file attachments.',
    tech: ['React.js', 'Express.js', 'Socket.io', 'Tailwind CSS'],
    category: 'fullstack',
    github: 'https://github.com',
    live: 'https://example.com',
    bgGradient: 'from-amber-500 via-orange-500 to-red-500'
  },
  {
    id: 4,
    title: 'API Performance Profiler',
    description: 'A lightweight developer tool for monitoring API latency, error rates, payload metrics, and general routing usage logs.',
    tech: ['Node.js', 'Express.js', 'MySQL', 'Chart.js'],
    category: 'backend',
    github: 'https://github.com',
    live: 'https://example.com',
    bgGradient: 'from-slate-700 via-indigo-900 to-slate-900'
  },
  {
    id: 5,
    title: 'Weather Deck',
    description: 'A glassmorphic dashboard showcasing complex meteorological analytics, 7-day forecast data charts, and dynamic weather-based backgrounds.',
    tech: ['React.js', 'Chart.js', 'Tailwind CSS', 'Weather API'],
    category: 'frontend',
    github: 'https://github.com',
    live: 'https://example.com',
    bgGradient: 'from-cyan-500 via-blue-500 to-indigo-600'
  },
  {
    id: 6,
    title: 'Server Log Indexer',
    description: 'A backend server framework pipeline module designed to digest large system logs, index key patterns, and trigger warning notifications.',
    tech: ['Node.js', 'Redis', 'Winston', 'ElasticSearch'],
    category: 'backend',
    github: 'https://github.com',
    live: 'https://example.com',
    bgGradient: 'from-emerald-600 via-teal-700 to-cyan-800'
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const filteredProjects = projectsData.filter(
    (proj) => filter === 'all' || proj.category === filter
  );

  return (
    <section id="projects" className="py-24 bg-slate-50/50 dark:bg-darkBg/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary-500 dark:text-primary-400">
            Portfolio
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Recent Projects
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2 rounded-2xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 border ${
                filter === cat.id
                  ? 'bg-gradient-to-tr from-primary-500 to-accent-500 text-white border-transparent shadow-md shadow-primary-500/10 scale-102'
                  : 'bg-white/40 dark:bg-darkCard/40 border-slate-200/50 dark:border-darkBorder text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/60 glass'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group rounded-3xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 overflow-hidden shadow-sm hover:shadow-xl hover:scale-102 flex flex-col justify-between transition-all duration-300 glass"
              >
                {/* Decorative Tech Image Area (CSS Gradients) */}
                <div className={`h-48 w-full bg-gradient-to-tr ${project.bgGradient} relative flex items-center justify-center p-6 text-white overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Floating abstract decorative icons */}
                  <div className="absolute top-4 right-4 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10">
                    {project.category}
                  </div>
                  
                  <div className="text-center">
                    <h3 className="text-2xl font-black tracking-tight drop-shadow-md">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-505 dark:text-slate-400 border border-slate-200/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Actions Links */}
                  <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-800/60 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200"
                    >
                      <GithubIcon size={16} />
                      Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 ml-auto"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
