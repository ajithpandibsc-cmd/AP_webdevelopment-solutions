import React, { useState } from 'react';
import { Sparkles, ShieldCheck, Search, PlusCircle, Menu, X, Zap, Terminal, User, CheckCircle2 } from 'lucide-react';
import { APLogo } from './APLogo.jsx';

export const Navbar = ({
  onOpenOrderModal,
  onOpenTrackerModal,
  onOpenAdminPortal,
  onOpenMSSQLStudio,
  onOpenCustomerPortal,
  currentUser,
  performanceMode,
  onTogglePerformanceMode,
  activeOrdersCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 lg:px-8 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto rounded-2xl bg-indigo-950/70 backdrop-blur-xl border border-indigo-500/30 shadow-2xl shadow-indigo-950/40 px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <APLogo size="md" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200">
          <a href="#slideshow" className="hover:text-cyan-300 transition-colors">3D Slideshow</a>
          <a href="#stack" className="hover:text-cyan-300 transition-colors">Tech Stack</a>
          <a href="#services" className="hover:text-cyan-300 transition-colors">Services & Pricing</a>
          <a href="#portfolio" className="hover:text-cyan-300 transition-colors">Portfolio</a>
          <a href="#faq" className="hover:text-cyan-300 transition-colors">FAQ</a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Customer Auth Portal */}
          <button
            onClick={onOpenCustomerPortal}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-900/80 to-slate-900 hover:from-indigo-800 text-xs font-bold text-cyan-300 border border-indigo-500/40 transition-all shadow-md"
          >
            <div className="w-5 h-5 rounded-lg bg-cyan-500 text-slate-950 font-extrabold flex items-center justify-center text-[10px]">
              {currentUser?.displayName ? currentUser.displayName[0].toUpperCase() : <User className="w-3 h-3" />}
            </div>
            <span className="hidden lg:inline">{currentUser ? currentUser.displayName.split(' ')[0] : 'Client Login'}</span>
          </button>

          {/* 3D Performance Mode Switcher */}
          <button
            onClick={onTogglePerformanceMode}
            title={performanceMode ? "Switch to 3D Ultra Quality" : "Switch to High-Performance Mode"}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 text-xs text-slate-200 border border-indigo-500/30 transition-all"
          >
            <Zap className={`w-3.5 h-3.5 ${performanceMode ? 'text-amber-400' : 'text-cyan-400'}`} />
            <span>{performanceMode ? '3D Fast' : '3D Ultra'}</span>
          </button>

          {/* Track Order Button */}
          <button
            onClick={onOpenTrackerModal}
            className="relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-950/90 hover:bg-indigo-900 text-xs font-semibold text-slate-200 border border-indigo-500/30 transition-all"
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
            className="p-2 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 text-slate-300 hover:text-white border border-indigo-500/30 transition-colors"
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
            onClick={onOpenCustomerPortal}
            className="px-2.5 py-1.5 rounded-lg bg-indigo-900 text-xs font-bold text-cyan-300 border border-indigo-500/40"
          >
            Login
          </button>
          <button
            onClick={onOpenOrderModal}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-xs font-bold text-slate-950 shadow-md"
          >
            Order
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-indigo-950 text-slate-300 hover:text-white border border-indigo-500/30"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden mt-2 p-4 rounded-2xl bg-indigo-950/95 backdrop-blur-2xl border border-indigo-500/30 flex flex-col gap-3 shadow-2xl animate-in fade-in slide-in-from-top-2 text-white">
          <nav className="flex flex-col gap-2.5 text-sm font-medium text-slate-200 border-b border-indigo-500/20 pb-3">
            <a href="#slideshow" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-indigo-900/50">3D Slideshow</a>
            <a href="#stack" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-indigo-900/50">Tech Stack</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-indigo-900/50">Services & Pricing</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-indigo-900/50">Portfolio</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="px-3 py-1.5 rounded-lg hover:bg-indigo-900/50">FAQ</a>
          </nav>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenCustomerPortal(); }}
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-indigo-900 text-xs text-cyan-300 border border-indigo-500/40 font-bold"
            >
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>Customer Portal</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenTrackerModal(); }}
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-indigo-900/80 text-xs text-slate-200 border border-indigo-500/30"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span>Track Order</span>
            </button>
          </div>

          <button
            onClick={() => { setMobileMenuOpen(false); onOpenOrderModal(); }}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 font-bold text-xs text-slate-950 shadow-lg flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Place New Project Order</span>
          </button>
        </div>
      )}
    </header>
  );
};
