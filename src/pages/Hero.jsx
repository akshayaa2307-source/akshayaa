import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowDown, ChevronRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../components/SocialIcons';

const roles = ['Full Stack Developer', 'React.js Specialist', 'UI/UX Enthusiast', 'Problem Solver'];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 85;

    if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative pt-20 pb-16 grid-bg"
    >
      {/* Background blobs for premium depth */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-primary-400/20 dark:bg-primary-500/10 rounded-full blur-3xl animate-float-slow -z-10"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent-400/20 dark:bg-accent-500/10 rounded-full blur-3xl animate-float-slower -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20 inline-block mb-5">
                Available for Freelance & Full-time
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-emerald-500 to-accent-500">Akshayaa</span>
            </motion.h1>

            {/* Typing text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-10 md:h-12 mt-3 flex items-center justify-center lg:justify-start"
            >
              <span className="text-xl sm:text-2xl font-bold text-slate-600 dark:text-slate-300">
                I build things as a{' '}
                <span className="text-primary-600 dark:text-primary-400 typing-cursor border-primary-500">
                  {displayText}
                </span>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              I specialize in engineering high-performance, modular, and beautifully designed web interfaces. Let's create scalable digital solutions that elevate user experiences.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="group w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-tr from-primary-500 to-accent-500 text-white font-bold tracking-wide shadow-lg shadow-primary-500/20 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Hire Me 
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <a
                href="/Akshayaa_Resume.pdf"
                download="Akshayaa_Resume.pdf"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl border border-slate-200/80 dark:border-darkBorder bg-white/40 dark:bg-darkCard/40 text-slate-800 dark:text-slate-200 font-bold tracking-wide shadow-sm hover:scale-105 hover:bg-slate-50 dark:hover:bg-slate-800/80 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 glass"
              >
                <FileText size={18} />
                Download CV
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="mt-8 flex items-center justify-center lg:justify-start gap-5 text-slate-500 dark:text-slate-400"
            >
              {[
                { icon: <GithubIcon size={20} />, href: 'https://github.com' },
                { icon: <LinkedinIcon size={20} />, href: 'https://linkedin.com' },
                { icon: <TwitterIcon size={20} />, href: 'https://twitter.com' },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-slate-200/50 dark:border-darkBorder bg-white/40 dark:bg-darkCard/40 text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 hover:-translate-y-1 shadow-sm transition-all duration-200 glass"
                >
                  {item.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right side Profile Visual / Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
            >
              {/* Spinning outline circle */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/40 dark:border-primary-500/20 animate-spin-slow"></div>
              
              {/* Outer decoration glow */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary-500 to-accent-500 opacity-20 blur-xl"></div>
              
              {/* Glassmorphic content container */}
              <div className="absolute inset-3 rounded-full overflow-hidden flex items-center justify-center bg-white/5 dark:bg-darkCard/10 border border-white/20 dark:border-white/5 shadow-2xl glass">
                <div className="text-center p-8 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-primary-400 to-accent-500 p-1 mb-6 shadow-xl rotate-6 hover:rotate-0 transition-transform duration-300">
                    <div className="w-full h-full bg-slate-900 rounded-2xl flex items-center justify-center text-white text-3xl font-extrabold">
                      A
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-slate-100">
                    Akshayaa
                  </h3>
                  <p className="text-xs font-semibold text-primary-500 mt-1 uppercase tracking-widest">
                    Software Engineer
                  </p>
                  <div className="flex gap-2 mt-4 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">HTML/CSS</span>
                    <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">React.js</span>
                    <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800">NodeJS</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Scroll Down mouse */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => scrollToSection('about')}
        >
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Scroll Down
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-slate-300 dark:border-slate-700 flex justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-2 bg-primary-500 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
