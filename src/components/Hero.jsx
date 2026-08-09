import React from 'react';
import { Sparkles, ArrowRight, Code2, Database, Zap, Layers, Server } from 'lucide-react';
import { APLogo } from './APLogo.jsx';

export const Hero = ({ onOpenOrderModal }) => {
  return (
    <section className="relative pt-12 pb-16 px-4 lg:px-8 overflow-hidden z-20">
      <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
        
        {/* Company Identity & Availability Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/40 backdrop-blur-md shadow-xl text-xs font-bold text-slate-200">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 font-extrabold uppercase tracking-wider">AP-WEBDEVELOPMENT & SOLUTIONS</span>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-indigo-950/80 border border-emerald-500/40 backdrop-blur-md shadow-xl text-xs font-semibold text-slate-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400">Available for Freelance Projects</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">Fast Turnaround</span>
          </div>
        </div>

        {/* Main Hero Headline */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white font-sans leading-[1.1]">
            Custom Web Development with{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
              Vibrant 3D Innovation
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            I build high-performance, lag-free web applications using{' '}
            <strong className="text-cyan-300 font-semibold">React</strong> on the front end and{' '}
            <strong className="text-emerald-300 font-semibold">Node.js & Express</strong> on the back end, backed by{' '}
            <strong className="text-amber-300 font-semibold">Firebase</strong> and{' '}
            <strong className="text-rose-300 font-semibold">MS SQL Server</strong> databases.
          </p>
        </div>

        {/* Interactive Stack Badge Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-semibold shadow-md backdrop-blur-md">
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>React 19 SPA</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold shadow-md backdrop-blur-md">
            <Server className="w-3.5 h-3.5 text-emerald-400" />
            <span>Node.js & Express</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-950/80 border border-amber-500/40 text-amber-300 text-xs font-semibold shadow-md backdrop-blur-md">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Firebase Realtime DB</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-950/80 border border-rose-500/40 text-rose-300 text-xs font-semibold shadow-md backdrop-blur-md">
            <Database className="w-3.5 h-3.5 text-rose-400" />
            <span>MS SQL Server</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenOrderModal}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 font-bold text-sm text-slate-950 shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:scale-[1.03] flex items-center justify-center gap-3 group"
          >
            <Sparkles className="w-5 h-5 text-slate-950 group-hover:rotate-12 transition-transform" />
            <span>Send Details & Place Order</span>
            <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#services"
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-indigo-950/80 hover:bg-indigo-900 text-slate-200 border border-indigo-500/30 font-semibold text-sm transition-all flex items-center justify-center gap-2"
          >
            <Layers className="w-4 h-4 text-slate-400" />
            <span>View Packages & Pricing</span>
          </a>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-indigo-500/20">
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-white font-mono">100%</div>
            <div className="text-xs text-slate-300 mt-1 font-medium">On-Time Delivery</div>
          </div>
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-cyan-300 font-mono">60 FPS</div>
            <div className="text-xs text-slate-300 mt-1 font-medium">Lag-free 3D Graphics</div>
          </div>
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-fuchsia-300 font-mono">5.0 ★</div>
            <div className="text-xs text-slate-300 mt-1 font-medium">Client Rating</div>
          </div>
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-emerald-300 font-mono">24/7</div>
            <div className="text-xs text-slate-300 mt-1 font-medium">Order Status Tracking</div>
          </div>
        </div>

      </div>
    </section>
  );
};
