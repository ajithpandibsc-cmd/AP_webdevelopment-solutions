import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data.js';
import { ExternalLink, Award, CheckCircle2 } from 'lucide-react';

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [previewProject, setPreviewProject] = useState(null);

  const filteredProjects = activeFilter === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.stack.includes(activeFilter));

  return (
    <section id="portfolio" className="py-20 px-4 lg:px-8 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-semibold text-emerald-400">
            <Award className="w-3.5 h-3.5" />
            <span>Proven Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-sans">
            Featured Portfolio Showcase
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Real-world React front ends, Express Node.js backends, Firebase integrations, and MS SQL relational database projects built for clients.
          </p>
        </div>

        {/* Stack Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'react', label: 'React 19' },
            { id: 'express', label: 'Node & Express' },
            { id: 'firebase', label: 'Firebase' },
            { id: 'mssql', label: 'MS SQL Server' }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setActiveFilter(btn.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeFilter === btn.id
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-slate-900/60 border border-slate-800/80 overflow-hidden hover:border-slate-700 transition-all duration-300 group flex flex-col justify-between backdrop-blur-xl"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700 text-[11px] font-semibold text-cyan-400">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.stack.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300 uppercase">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer / Metrics */}
              <div className="px-6 py-4 border-t border-slate-800/80 bg-slate-950/40 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{item.metrics.performance}% Performance</span>
                </div>
                <button
                  onClick={() => setPreviewProject(item)}
                  className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  <span>Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      {previewProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="max-w-xl w-full rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{previewProject.title}</h3>
                <p className="text-xs text-cyan-400 font-semibold">{previewProject.category}</p>
              </div>
              <button
                onClick={() => setPreviewProject(null)}
                className="px-3 py-1 rounded-lg bg-slate-800 text-xs text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>

            <img
              src={previewProject.image}
              alt={previewProject.title}
              referrerPolicy="no-referrer"
              className="w-full h-48 object-cover rounded-2xl border border-slate-800"
            />

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {previewProject.description}
            </p>

            <div className="grid grid-cols-3 gap-3 p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center text-xs">
              <div>
                <div className="text-slate-400 text-[10px]">Lighthouse</div>
                <div className="font-bold text-emerald-400">{previewProject.metrics.performance}%</div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px]">Delivery</div>
                <div className="font-bold text-cyan-400">{previewProject.metrics.completionTime}</div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px]">Database</div>
                <div className="font-bold text-amber-400">{previewProject.metrics.database}</div>
              </div>
            </div>

            <button
              onClick={() => setPreviewProject(null)}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
            >
              Done Reviewing
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
