import React from 'react';
import { APLogo } from './APLogo.jsx';

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/80 py-12 px-4 lg:px-8 relative z-10 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <APLogo size="sm" />
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-cyan-400">React 19</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-emerald-400">Node.js</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">Express API</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-amber-400">Firebase</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-rose-400">MS SQL</span>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right text-[11px] text-slate-500">
          © {new Date().getFullYear()} AP-WEBDEVELOPMENT & SOLUTIONS. Built with 3D WebGL Innovation.
        </div>

      </div>
    </footer>
  );
};
