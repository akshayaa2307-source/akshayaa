import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Zap, Shield, Sparkles, Cpu, MessagesSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#080b11] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/30 via-slate-950 to-[#080b11] text-slate-100 flex flex-col justify-between relative overflow-hidden">
      
      {/* Radiant glow background shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none" />

      {/* Header bar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Antigravity<span className="text-indigo-500">.ai</span>
          </span>
        </div>

        <nav className="flex items-center gap-6">
          <Link to="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link to="/login?register=true" className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white shadow-md shadow-indigo-500/20 transition-all transform hover:-translate-y-[1px]">
            Get Started
          </Link>
        </nav>
      </header>

      {/* Hero section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 flex flex-col lg:flex-row items-center justify-center gap-12 py-12 z-10">
        <div className="flex-1 text-center lg:text-left space-y-6 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-white/5 text-xs text-indigo-400 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Generation AI Chat Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none">
            Stateless, Real-Time <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-indigo-200 to-slate-200">
              AI Conversations.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed">
            Experience lightning fast latency, real-time response chunking, session tracking, and premium dark layouts engineered for developer workflows and scaled with Kubernetes & NGINX.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <Link to="/login" className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-semibold bg-gradient-to-r from-indigo-500 via-indigo-600 to-brand-600 hover:from-indigo-600 hover:to-brand-700 text-white shadow-xl shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 group">
              <span>Start Chatting Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#features" className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-semibold glass-panel text-slate-300 hover:text-white hover:bg-white/5 transition-all text-center">
              Explore Architecture
            </a>
          </div>
        </div>

        {/* Mockup Frame component */}
        <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
          <div className="absolute inset-0 bg-indigo-500/10 rounded-3xl blur-2xl transform rotate-3 scale-95" />
          <div className="relative glass-panel rounded-3xl overflow-hidden shadow-2xl border-white/10 p-2 transform rotate-1">
            <div className="bg-slate-950/80 rounded-2xl p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="text-xs text-slate-500 font-mono">antigravity.ai/chat</div>
                <div className="w-4" />
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-md bg-indigo-500 flex items-center justify-center font-sans font-bold text-white text-[10px]">U</div>
                  <div className="flex-1 bg-slate-900/60 p-2.5 rounded-xl border border-white/5 text-slate-300">
                    How do I implement Redis caching in node?
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center text-white"><Bot className="w-3.5 h-3.5" /></div>
                  <div className="flex-1 bg-indigo-950/30 p-2.5 rounded-xl border border-indigo-500/10 text-indigo-200">
                    <span className="text-emerald-400">Antigravity AI:</span> Here is your high-speed Redis query fallback setup:
                    <pre className="bg-slate-950 p-2 rounded-lg mt-2 text-[10px] text-slate-400 overflow-x-auto border border-white/5">
{`const val = await redis.get(key);
if (val) return JSON.parse(val);`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Showcase Section */}
      <section id="features" className="max-w-7xl w-full mx-auto px-6 py-20 z-10 border-t border-white/5">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight">Enterprise Infrastructure Out of the Box</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Designed for production workloads utilizing the full modern technology paradigm.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-2xl hover:border-indigo-500/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Stateless Scaling</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Stateless API instances coordinate seamlessly via Redis adapters to handle heavy real-time Socket notifications and messages.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl hover:border-indigo-500/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Secure-by-Default</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Equipped with Helmet protection headers, rate-limiting, CORS specifications, CSRF precautions, and JWT token rotation controls.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl hover:border-indigo-500/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Kubernetes Orchestration</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Complete Docker configs, multi-stage files, NGINX setups, and Kubernetes manifests ready for horizontal autoscaling.
            </p>
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 z-10 gap-4">
        <div>© 2026 Antigravity.ai. All rights reserved. Designed for scale.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300">Terms of Service</a>
          <a href="#" className="hover:text-slate-300">Architecture docs</a>
        </div>
      </footer>
    </div>
  );
}
