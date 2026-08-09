import React from 'react';
import { SERVICE_PACKAGES } from '../data.js';
import { Check, Clock, Sparkles, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

export const Services = ({ onSelectPackage }) => {
  return (
    <section id="services" className="py-20 px-4 lg:px-8 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-semibold text-fuchsia-400">
            <Zap className="w-3.5 h-3.5" />
            <span>Transparent Pricing & Turnaround</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-sans">
            Freelance Packages & Pricing
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Select a tailored web development package or submit custom project requirements. Every project includes clean code, 3D interactive graphics, and 100% mobile accessibility.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {SERVICE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden backdrop-blur-xl ${
                pkg.popular
                  ? 'bg-slate-900/90 border-2 border-cyan-500 shadow-2xl shadow-cyan-500/20 scale-[1.02]'
                  : 'bg-slate-900/50 border border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white">{pkg.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{pkg.tagline}</p>
                </div>

                <div className="flex items-baseline gap-1 border-b border-slate-800 pb-6">
                  <span className="text-xs text-slate-400 font-medium">Starting at</span>
                  <span className="text-3xl sm:text-4xl font-black text-white font-mono">${pkg.basePrice}</span>
                  <span className="text-xs text-slate-400">/ project</span>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-3 py-1.5 rounded-xl w-fit">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Est. {pkg.deliveryDays} Days Delivery</span>
                </div>

                {/* Features List */}
                <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Included Features</p>
                  <ul className="space-y-2.5">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Order Package CTA */}
              <div className="pt-8 mt-6 border-t border-slate-800/80 space-y-3">
                <button
                  onClick={() => onSelectPackage(pkg)}
                  className={`w-full py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 text-white shadow-xl shadow-cyan-500/20 hover:scale-[1.02]'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Order {pkg.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-center text-slate-500">Ideal for: {pkg.idealFor}</p>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Order Notice Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Need a custom web solution or specialized MS SQL architecture?</h4>
              <p className="text-slate-400 text-xs">Send custom details, requirements, and budget expectations directly for a tailored quote.</p>
            </div>
          </div>
          <button
            onClick={() => onSelectPackage(SERVICE_PACKAGES[1])}
            className="px-5 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold shrink-0 transition-colors"
          >
            Request Custom Order
          </button>
        </div>

      </div>
    </section>
  );
};
