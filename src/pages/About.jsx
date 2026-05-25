import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Briefcase, Calendar } from 'lucide-react';

const stats = [
  { icon: <Award className="text-primary-500 dark:text-primary-400" size={24} />, title: 'Experience', value: '2+ Years Coding' },
  { icon: <Briefcase className="text-emerald-500 dark:text-emerald-400" size={24} />, title: 'Projects', value: '12+ Completed' },
  { icon: <GraduationCap className="text-accent-500 dark:text-accent-400" size={24} />, title: 'Education', value: 'B.Sc in IT' }
];

const educationList = [
  {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Tech University',
    duration: '2020 - 2024',
    description: 'Specialized in Software Engineering and Database Systems. Graduated with Honors.'
  },
  {
    degree: 'Senior Secondary Education (Science)',
    institution: 'Apex Academy',
    duration: '2018 - 2020',
    description: 'Focused on Mathematics, Physics, and Computer Science.'
  }
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50/50 dark:bg-darkBg/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary-500 dark:text-primary-400">
            About Me
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Professional Profile & Journey
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Bio Card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 shadow-sm glass"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-4">
                My Story
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                Hi, I’m a passionate Full Stack Developer with skills in both frontend and backend development. I enjoy building responsive and user-friendly web applications using modern technologies like React.js, Node.js, Express.js, and MongoDB. I have experience creating complete web solutions, from designing attractive user interfaces to developing secure APIs and managing databases.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                I’m enthusiastic about learning new technologies, solving real-world problems, and developing scalable applications. I am currently looking for opportunities to enhance my skills through internships and collaborative projects in full stack development.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border border-slate-200/50 dark:border-darkBorder/80 bg-white/40 dark:bg-darkCard/40 text-center hover:scale-102 hover:shadow-md transition-all duration-200 glass"
                  >
                    <div className="flex justify-center mb-2">{stat.icon}</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      {stat.title}
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-1">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Education Card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 shadow-sm glass"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-6">
                Academic Background
              </h3>

              <div className="space-y-6">
                {educationList.map((edu, idx) => (
                  <div
                    key={idx}
                    className="relative pl-6 border-l border-slate-200 dark:border-slate-800 group hover:border-primary-500 dark:hover:border-primary-400 transition-colors duration-200"
                  >
                    {/* Glowing bullet marker */}
                    <div className="absolute top-1 left-0 -translate-x-1/2 w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-white dark:border-darkCard group-hover:bg-primary-500 dark:group-hover:bg-primary-400 group-hover:scale-110 transition-all duration-200"></div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                        {edu.degree}
                      </h4>
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        <Calendar size={10} />
                        {edu.duration}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-wide">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
