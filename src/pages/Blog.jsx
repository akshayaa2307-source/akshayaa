import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Search, ChevronRight } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'Optimizing React.js Performance: Code-Splitting and Lazy Loading',
    excerpt: 'Explore methods to reduce React bundle size, speed up initial page paint speed, and improve overall user retention metrics.',
    date: 'May 12, 2026',
    readTime: '6 min read',
    category: 'React',
    bgGradient: 'from-blue-600 to-indigo-650'
  },
  {
    id: 2,
    title: 'Mastering Tailwind CSS v4 custom theme setup structures',
    excerpt: 'A comprehensive guide on leveraging the new utility engines, CSS directives, HSL tailwind configuration systems, and modern variables.',
    date: 'Apr 28, 2026',
    readTime: '4 min read',
    category: 'CSS',
    bgGradient: 'from-cyan-500 to-emerald-500'
  },
  {
    id: 3,
    title: 'Designing scalable REST APIs using Express and Node.js middleware',
    excerpt: 'Understand patterns to structure API endpoints, write validation middleware layer, handle errors gracefully, and setup logging systems.',
    date: 'Mar 15, 2026',
    readTime: '8 min read',
    category: 'Backend',
    bgGradient: 'from-purple-650 to-pink-500'
  }
];

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-28 pb-16 grid-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-primary-500 dark:text-slate-400 dark:hover:text-primary-400 transition-colors duration-200"
          >
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Developer Blog
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Articles and tutorials sharing what I learn about frontend development and backend scaling.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 glass"
            />
          </div>
        </div>

        {/* Blog grid */}
        <div className="grid grid-cols-1 gap-6">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="group rounded-3xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start glass"
              >
                {/* Badge/Visual indicator (Gradients) */}
                <div className={`w-full md:w-44 h-32 rounded-2xl bg-gradient-to-tr ${post.bgGradient} flex-shrink-0 flex items-center justify-center p-4 text-white relative overflow-hidden shadow-sm`}>
                  <span className="text-2xl font-black opacity-20 select-none absolute">
                    {post.category}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-white/15 backdrop-blur-md text-[10px] font-bold tracking-widest uppercase border border-white/10 relative">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    {/* Meta info */}
                    <div className="flex items-center gap-4 text-xs font-bold text-slate-405 dark:text-slate-400 mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors duration-200 leading-tight">
                      {post.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-150 dark:border-slate-800/60">
                    <button className="flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-350 hover:text-primary-500 dark:hover:text-primary-400 group-hover:translate-x-1 transition-transform duration-200">
                      Read Article
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))
          ) : (
            <div className="text-center py-16">
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                No blog posts found matching your search.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Blog;
