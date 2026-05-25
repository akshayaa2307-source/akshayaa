import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Full Stack Developer Intern',
    company: 'InnovateTech Solutions',
    location: 'Remote',
    duration: 'Jun 2023 - Present',
    description: 'Spearheaded frontend and backend modules for enterprise-grade SaaS dashboards. Focused on performance tuning, query scaling, and clean layouts.',
    bullets: [
      'Built responsive user dashboards using React.js, Tailwind CSS, and Recoil.',
      'Orchestrated REST API backend routes in Node.js and MongoDB with query indexes.',
      'Enhanced web asset load speeds by 35% through lazy loading, image optimization, and bundle splitting.'
    ]
  },
  {
    id: 2,
    role: 'Frontend Developer Intern',
    company: 'PixelCraft Studio',
    location: 'Bangalore, India (Hybrid)',
    duration: 'Dec 2022 - May 2023',
    description: 'Worked closely with UX designers to translate pixel-perfect UI specs into fluid interactive components.',
    bullets: [
      'Engineered state management structures with Redux Toolkit for complex checkout states.',
      'Created micro-interactions and smooth scroll animations using Framer Motion.',
      'Wrote integration unit tests using Jest and React Testing Library to increase test coverage by 20%.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white/20 dark:bg-darkCard/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary-500 dark:text-primary-400">
            History
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Professional Experience
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-200/80 dark:border-slate-800/80 max-w-3xl mx-auto pl-6 sm:pl-10 space-y-12">
          
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 shadow-sm glass group hover:shadow-md transition-shadow duration-200"
            >
              {/* Timeline dot */}
              <div className="absolute top-8 left-0 -translate-x-[calc(100%+1px)] sm:-translate-x-[calc(100%+10px)] w-5 h-5 rounded-full border-4 border-slate-50 dark:border-darkBg bg-slate-300 dark:bg-slate-700 group-hover:bg-primary-500 dark:group-hover:bg-primary-400 group-hover:scale-110 transition-all duration-200"></div>

              {/* Card Meta info */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                    {exp.role}
                  </h3>
                  <p className="text-xs sm:text-sm font-extrabold text-slate-400 dark:text-slate-500 uppercase mt-0.5 tracking-wider">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-primary-500/10 text-primary-600 dark:text-primary-400">
                    <Calendar size={10} />
                    {exp.duration}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    <MapPin size={10} />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed mb-4">
                {exp.description}
              </p>

              {/* Responsibilities list */}
              <ul className="space-y-2">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                    <CheckCircle2 size={14} className="text-emerald-500 dark:text-emerald-400 mt-1 flex-shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
