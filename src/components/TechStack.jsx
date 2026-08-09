import React, { useState } from 'react';
import { TECH_STACK } from '../data.js';
import { Code2, Server, Cpu, Flame, Database, CheckCircle2, ArrowRightLeft, Sparkles } from 'lucide-react';

export const TechStack = () => {
  const [selectedTech, setSelectedTech] = useState('react');

  const getIconComponent = (iconName) => {
    switch (iconName) {
      case 'Atom': return <Code2 className="w-6 h-6 text-cyan-400" />;
      case 'Server': return <Server className="w-6 h-6 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-slate-200" />;
      case 'Flame': return <Flame className="w-6 h-6 text-amber-400" />;
      case 'Database': return <Database className="w-6 h-6 text-rose-400" />;
      default: return <Code2 className="w-6 h-6 text-cyan-400" />;
    }
  };

  const activeTech = TECH_STACK.find(t => t.id === selectedTech) || TECH_STACK[0];

  return (
    <section id="stack" className="py-20 px-4 lg:px-8 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-semibold text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Full-Stack Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-sans">
            Engineered with Premier Tech
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Specialized in high-speed, scalable web applications combining React front ends with robust Express Node.js backends and Firebase or MS SQL database layers.
          </p>
        </div>

        {/* Tech Selector Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {TECH_STACK.map((item) => {
            const isSelected = selectedTech === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedTech(item.id)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between gap-3 relative overflow-hidden ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-500/80 shadow-xl shadow-cyan-500/10 scale-[1.02]'
                    : 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    {getIconComponent(item.icon)}
                  </div>
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    {item.proficiency}%
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-white">{item.name}</h3>
                  <p className="text-[11px] text-slate-400">{item.category}</p>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 rounded-full transition-all duration-500"
                    style={{ width: `${item.proficiency}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Technology Deep Dive Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Tech Details Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                  {getIconComponent(activeTech.icon)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{activeTech.name}</h3>
                  <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{activeTech.category} Architecture</span>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                {activeTech.description}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Capabilities & Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeTech.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual Full-Stack Architecture Interactive Flow Box */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-300 font-mono">STACK PIPELINE</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">Latency &lt; 20ms</span>
              </div>

              <div className="space-y-3 text-xs font-mono">
                {/* Layer 1: React UI */}
                <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-cyan-200 flex items-center justify-between">
                  <span className="font-bold flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-400" />
                    React 19 Front End
                  </span>
                  <span className="text-[10px] text-cyan-400">Single Page App</span>
                </div>

                {/* Pipeline Arrow */}
                <div className="flex justify-center text-slate-500">
                  <ArrowRightLeft className="w-4 h-4 rotate-90" />
                </div>

                {/* Layer 2: Express Node API */}
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 flex items-center justify-between">
                  <span className="font-bold flex items-center gap-2">
                    <Server className="w-4 h-4 text-emerald-400" />
                    Node.js Express REST API
                  </span>
                  <span className="text-[10px] text-emerald-400">JWT & Auth Guards</span>
                </div>

                {/* Pipeline Arrow */}
                <div className="flex justify-center text-slate-500">
                  <ArrowRightLeft className="w-4 h-4 rotate-90" />
                </div>

                {/* Layer 3: Database (Firebase or MS SQL) */}
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 flex items-center justify-between">
                  <span className="font-bold flex items-center gap-2">
                    <Database className="w-4 h-4 text-amber-400" />
                    Firebase / MS SQL Server
                  </span>
                  <span className="text-[10px] text-amber-400">ACID / Realtime</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
