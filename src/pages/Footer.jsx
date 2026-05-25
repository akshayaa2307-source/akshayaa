import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../components/SocialIcons';

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleQuickLinkClick = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="border-t border-slate-200/60 dark:border-darkBorder bg-white/40 dark:bg-darkCard/20 py-12 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          
          {/* Logo & Copyright */}
          <div className="flex flex-col items-start gap-3">
            <Link
              to="/"
              onClick={() => handleQuickLinkClick('home')}
              className="flex items-center space-x-2 text-lg font-extrabold group"
            >
              <div className="p-1 rounded-lg bg-gradient-to-tr from-primary-500 to-accent-500 text-white shadow-sm shadow-primary-500/10">
                <Terminal size={14} />
              </div>
              <span className="text-slate-900 dark:text-white font-sans">
                Akshayaa<span className="text-primary-500">.</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} Akshayaa. All rights reserved.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { name: 'About', id: 'about' },
              { name: 'Skills', id: 'skills' },
              { name: 'Projects', id: 'projects' },
              { name: 'Experience', id: 'experience' },
              { name: 'Contact', id: 'contact' },
            ].map((link) => (
              <button
                key={link.name}
                onClick={() => handleQuickLinkClick(link.id)}
                className="text-xs font-bold text-slate-505 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
            <Link
              to="/blog"
              className="text-xs font-bold text-slate-505 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200"
            >
              Blog
            </Link>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            {[
              { icon: <GithubIcon size={18} />, href: 'https://github.com' },
              { icon: <LinkedinIcon size={18} />, href: 'https://linkedin.com' },
              { icon: <TwitterIcon size={18} />, href: 'https://twitter.com' },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-slate-200/50 dark:border-darkBorder bg-white/40 dark:bg-darkCard/40 hover:text-primary-500 dark:hover:text-primary-400 hover:-translate-y-0.5 shadow-sm transition-all duration-200 glass"
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
