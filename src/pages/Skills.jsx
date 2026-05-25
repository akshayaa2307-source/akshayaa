import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Code } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Skills', icon: <Code size={14} /> },
  { id: 'frontend', name: 'Frontend', icon: <Layout size={14} /> },
  { id: 'backend', name: 'Backend', icon: <Server size={14} /> },
  { id: 'database', name: 'Database', icon: <Database size={14} /> },
];

const skillsData = [
  { name: 'React.js', category: 'frontend', level: 90, color: 'from-blue-500 to-indigo-500' },
  { name: 'JavaScript (ES6+)', category: 'frontend', level: 88, color: 'from-yellow-400 to-amber-500' },
  { name: 'Tailwind CSS', category: 'frontend', level: 92, color: 'from-cyan-400 to-teal-500' },
  { name: 'HTML5 & CSS3', category: 'frontend', level: 95, color: 'from-orange-400 to-red-500' },
  { name: 'Node.js', category: 'backend', level: 85, color: 'from-green-500 to-emerald-600' },
  { name: 'Express.js', category: 'backend', level: 80, color: 'from-gray-500 to-slate-700' },
  { name: 'MongoDB', category: 'database', level: 78, color: 'from-emerald-500 to-green-700' },
  { name: 'MySQL', category: 'database', level: 85, color: 'from-blue-600 to-sky-700' },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = skillsData.filter(
    (skill) => activeCategory === 'all' || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 bg-white/20 dark:bg-darkCard/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary-500 dark:text-primary-400">
            Skills
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Technical Expertise
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 border ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-tr from-primary-500 to-accent-500 text-white border-transparent shadow-md shadow-primary-500/10 scale-102'
                  : 'bg-white/40 dark:bg-darkCard/40 border-slate-200/50 dark:border-darkBorder text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/60 glass'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="p-6 rounded-2xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 shadow-sm flex flex-col items-center justify-center text-center glass hover:shadow-lg hover:border-primary-500/30 dark:hover:border-primary-500/20 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Subtle background glow on hover */}
              <div className={`absolute -inset-px bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`} />
              
              {/* Visual Category colored dot */}
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${skill.color} mb-4 shadow-sm`} />
              
              <span className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                {skill.name}
              </span>
              
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-2">
                {skill.category}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
