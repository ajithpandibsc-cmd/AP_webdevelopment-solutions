import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data.js';
import { ExternalLink, Award, CheckCircle2, Sparkles, Eye } from 'lucide-react';

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [previewProject, setPreviewProject] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const filteredProjects = activeFilter === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.stack.includes(activeFilter));

  return (
    <section id="portfolio" className="py-20 px-4 lg:px-8 relative z-20">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-xs font-semibold text-cyan-300">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span>Proven Enterprise & Web Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent font-sans">
            Featured 3D Project Portfolio
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Real-world React front ends, Express Node.js REST APIs, Firebase real-time sync, and MS SQL relational database architectures built for clients.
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
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 shadow-lg shadow-cyan-500/20 font-bold'
                  : 'bg-indigo-950/60 text-slate-300 hover:text-white border border-indigo-500/20 hover:border-indigo-500/40'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid with 3D Card Depth */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredProjects.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="rounded-3xl bg-gradient-to-b from-indigo-950/60 via-slate-900/90 to-indigo-950/80 border border-indigo-500/30 overflow-hidden hover:border-cyan-400/50 transition-all duration-500 group flex flex-col justify-between backdrop-blur-xl shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 transform relative"
            >
              {/* Glossy reflection sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div>
                {/* Image Banner with 3D Depth */}
                <div className="relative h-52 overflow-hidden bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-90" />
                  
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md border border-indigo-500/30 text-[11px] font-semibold text-cyan-300 shadow-md">
                    {item.category}
                  </span>

                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-[10px] font-mono font-bold text-emerald-300 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" /> 3D View
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.stack.map((s) => (
                      <span key={s} className="px-2.5 py-1 rounded-lg bg-indigo-950/80 border border-indigo-500/20 text-[10px] font-mono text-cyan-300 uppercase">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer / Metrics */}
              <div className="px-6 py-4 border-t border-indigo-500/20 bg-indigo-950/40 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{item.metrics.performance}% Performance</span>
                </div>
                <button
                  onClick={() => setPreviewProject(item)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold transition-all"
                >
                  <span>3D Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      {previewProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-2xl animate-in fade-in">
          <div className="max-w-xl w-full rounded-3xl bg-slate-900 border border-indigo-500/40 p-6 sm:p-8 space-y-6 shadow-2xl relative text-white">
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
              className="w-full h-52 object-cover rounded-2xl border border-indigo-500/30 shadow-lg"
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
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs"
            >
              Done Reviewing
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
