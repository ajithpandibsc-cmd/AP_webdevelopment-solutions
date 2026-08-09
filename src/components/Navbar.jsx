import React, { useState } from 'react';
import { Sparkles, ShieldCheck, Search, PlusCircle, Menu, X, Zap, Terminal } from 'lucide-react';
import { APLogo } from './APLogo.jsx';

export const Navbar = ({
  onOpenOrderModal,
  onOpenTrackerModal,
  onOpenAdminPortal,
  onOpenMSSQLStudio,
  performanceMode,
  onTogglePerformanceMode,
  activeOrdersCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 lg:px-8 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl shadow-purple-950/20 px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <APLogo size="md" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <a href="#stack" className="hover:text-cyan-400 transition-colors">Tech Stack</a>
          <a href="#services" className="hover:text-cyan-400 transition-colors">Services & Pricing</a>
          <a href="#portfolio" className="hover:text-cyan-400 transition-colors">Portfolio</a>
          <a href="#faq" className="hover:text-cyan-400 transition-colors">FAQ</a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* 3D Performance Mode Switcher */}
          <button
            onClick={onTogglePerformanceMode}
            title={performanceMode ? "Switch to 3D Ultra Quality" : "Switch to High-Performance Mode"}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-xs text-slate-300 border border-slate-700/60 transition-all"
          >
            <Zap className={`w-3.5 h-3.5 ${performanceMode ? 'text-amber-400' : 'text-cyan-400'}`} />
            <span>{performanceMode ? '3D Fast' : '3D Ultra'}</span>
          </button>

          {/* Track Order Button */}
          <button
            onClick={onOpenTrackerModal}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700/80 text-xs font-semibold text-slate-200 border border-slate-700/80 transition-all hover:border-slate-600"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span>Track Order</span>
            {activeOrdersCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping absolute top-1 right-1" />
            )}
          </button>

          {/* MSSQL Studio Console */}
          <button
            onClick={onOpenMSSQLStudio}
            title="MSSQL Query Studio"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-xs font-bold text-cyan-300 border border-cyan-500/30 transition-all shadow-sm"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden lg:inline">MSSQL Studio</span>
          </button>

          {/* Freelancer Admin View */}
          <button
            onClick={onOpenAdminPortal}
            title="Freelancer Dashboard"
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700/60 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-purple-400" />
          </button>

          {/* Place Order CTA */}
          <button
            onClick={onOpenOrderModal}
            className="relative group overflow-hidden rounded-xl p-[1px] font-semibold text-xs transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-cyan-500/25"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 animate-gradient-x" />
            <div className="relative flex items-center gap-2 px-4 py-2 rounded-[11px] bg-slate-950 transition-all duration-300 group-hover:bg-opacity-80 text-white">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
              <span>Place Order</span>
            </div>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenOrderModal}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-xs font-bold text-white shadow-md"
          >
            Order
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden mt-2 p-4 rounded-2xl bg-slate-900/95 backdrop-blur-2xl border border-slate-800 flex flex-col gap-3 shadow-2xl animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col gap-2.5 text-sm font-medium text-slate-300 border-b border-slate-800 pb-3">
            <a href="#stack" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-slate-800">Tech Stack</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-slate-800">Services & Pricing</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-slate-800">Portfolio</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-slate-800">FAQ</a>
          </nav>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenTrackerModal(); }}
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-800 text-xs text-slate-200 border border-slate-700"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span>Track Order</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdminPortal(); }}
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-800 text-xs text-purple-300 border border-slate-700"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>Admin Portal</span>
            </button>
          </div>

          <button
            onClick={() => { setMobileMenuOpen(false); onOpenOrderModal(); }}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 font-bold text-xs text-white shadow-lg flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Place New Project Order</span>
          </button>
        </div>
      )}
    </header>
  );
};
