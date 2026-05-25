import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, Copy, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedText, setCopiedText] = useState('');

  const emailAddress = 'akshayaa2307@gmail.com';
  const phoneNumber = '7200035858';

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      tempErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Mock API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1800);
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50/50 dark:bg-darkBg/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary-500 dark:text-primary-400">
            Get In Touch
          </h2>
          <p className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Let's Start a Project
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Contact Information Cards (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 glass shadow-sm"
            >
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                
                {/* Email Info Card */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/40 dark:bg-darkCard/40 border border-slate-200/30 dark:border-darkBorder/40">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary-500/10 text-primary-500">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        Email Me
                      </p>
                      <p className="text-sm font-extrabold text-slate-700 dark:text-slate-200 mt-0.5 break-all">
                        {emailAddress}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(emailAddress, 'email')}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-primary-500 transition-all duration-200 relative"
                    aria-label="Copy email"
                  >
                    <Copy size={16} />
                    {copiedText === 'email' && (
                      <span className="absolute -top-8 right-0 bg-slate-900 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg shadow-md whitespace-nowrap">
                        Copied!
                      </span>
                    )}
                  </button>
                </div>

                {/* Phone Info Card */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/40 dark:bg-darkCard/40 border border-slate-200/30 dark:border-darkBorder/40">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        Call Me
                      </p>
                      <p className="text-sm font-extrabold text-slate-700 dark:text-slate-200 mt-0.5">
                        {phoneNumber}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(phoneNumber, 'phone')}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-primary-500 transition-all duration-200 relative"
                    aria-label="Copy phone number"
                  >
                    <Copy size={16} />
                    {copiedText === 'phone' && (
                      <span className="absolute -top-8 right-0 bg-slate-900 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg shadow-md whitespace-nowrap">
                        Copied!
                      </span>
                    )}
                  </button>
                </div>

                {/* Location Info Card */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 dark:bg-darkCard/40 border border-slate-200/30 dark:border-darkBorder/40">
                  <div className="p-3 rounded-xl bg-accent-500/10 text-accent-500">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      Location
                    </p>
                    <p className="text-sm font-extrabold text-slate-700 dark:text-slate-200 mt-0.5">
                      Madurai, India
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

          {/* Contact Form (7 Columns) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="p-6 sm:p-8 rounded-3xl border border-slate-200/60 dark:border-darkBorder bg-white/50 dark:bg-darkCard/50 glass shadow-sm"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name Input */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-darkBg/30 text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 ${
                      errors.name ? 'border-red-500/60 focus:border-red-500' : 'border-slate-200/60 dark:border-darkBorder'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs font-semibold mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-darkBg/30 text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 ${
                      errors.email ? 'border-red-500/60 focus:border-red-500' : 'border-slate-200/60 dark:border-darkBorder'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs font-semibold mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message Input */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project details..."
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-darkBg/30 text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 resize-none ${
                      errors.message ? 'border-red-500/60 focus:border-red-500' : 'border-slate-200/60 dark:border-darkBorder'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs font-semibold mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 rounded-xl bg-gradient-to-tr from-primary-500 to-accent-500 text-white font-bold tracking-wide shadow-lg shadow-primary-500/20 hover:scale-101 active:scale-99 hover:shadow-xl disabled:opacity-70 disabled:hover:scale-100 disabled:active:scale-100 transition-all duration-200 flex items-center justify-center gap-2.5"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>

                {/* Success Banner */}
                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-3 text-sm font-semibold"
                    >
                      <CheckCircle size={18} className="flex-shrink-0" />
                      <span>Thank you! Your message was sent successfully.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
