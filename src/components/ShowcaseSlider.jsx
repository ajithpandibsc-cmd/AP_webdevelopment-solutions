import React, { useState, useEffect, useRef } from 'react';
import {
  Layers,
  ChevronLeft,
  ChevronRight,
  Plus,
  Play,
  Pause,
  Sliders,
  Sparkles,
  Database,
  Terminal,
  ExternalLink,
  CheckCircle2,
  X,
  Palette,
  Eye,
  Zap,
  Image as ImageIcon,
  Flame,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase.js';

export const INITIAL_SLIDES = [
  {
    id: 'slide-1',
    title: 'Fullstack React 19 & Express REST API Engine',
    category: 'Architecture',
    description: 'High-speed Single Page Application with asynchronous Express Node.js REST API routes, sub-100ms response latency, and modular component architecture.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    tags: ['React 19', 'Express API', 'Tailwind CSS', 'Vite'],
    colorPreset: 'cyan',
    highlights: ['Sub-100ms API latency', '100/100 Lighthouse Performance', 'CORS & Rate Limiting Guard']
  },
  {
    id: 'slide-2',
    title: 'Firebase Firestore Real-Time Synchronization',
    category: 'Cloud Database',
    description: 'Serverless Cloud Firestore database with real-time WebSocket listeners, security rules, instant data persistence, and zero-downtime offline cache.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    tags: ['Firebase', 'Firestore', 'Auth', 'Real-time Sync'],
    colorPreset: 'emerald',
    highlights: ['Instant WebSocket sync', 'Granular Security Rules', 'Client & Server State Mirroring']
  },
  {
    id: 'slide-3',
    title: 'Enterprise MS SQL Server T-SQL Query Console',
    category: 'Relational SQL',
    description: 'Custom integrated T-SQL query translation engine executing SELECT, INSERT, UPDATE, DELETE, and INFORMATION_SCHEMA commands over NoSQL & SQL endpoints.',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=80',
    tags: ['MS SQL Server', 'T-SQL', 'Stored Procedures', 'ACID Transactions'],
    colorPreset: 'purple',
    highlights: ['T-SQL Parser & Translator', 'Information Schema Queries', 'Export CSV Data Engine']
  },
  {
    id: 'slide-4',
    title: '3D WebGL Canvas & Particle Physics System',
    category: '3D Graphics',
    description: 'Hardware-accelerated Three.js WebGL canvas featuring dynamic 3D glass Torus Knot geometry, orbital particle clouds, floating mesh objects, and mouse light tracking.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    tags: ['Three.js', 'WebGL 2.0', 'Particle Physics', 'Hardware Accel'],
    colorPreset: 'amber',
    highlights: ['Interactive Mouse Tilt', '60 FPS Frame Throttling', 'Adaptive Low-Power Mode']
  },
  {
    id: 'slide-5',
    title: 'Customer Auth Portal & Order Tracking Engine',
    category: 'Client Portal',
    description: 'Integrated client authentication portal with Firebase email/pass signup, guest mode, order history view, and workspace theme customizer.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['Client Portal', 'Firebase Auth', 'Order Tracker', 'Live Status'],
    colorPreset: 'rose',
    highlights: ['Firebase Auth Session', 'Instant Receipt Generator', 'Live Status Stage Tracker']
  },
  {
    id: 'slide-6',
    title: 'Responsive Cross-Platform UI & High-DPI Scaling',
    category: 'UI/UX Design',
    description: 'Mobile-first fluid layouts with desktop-first precision spacing, glassmorphic card overlays, custom typography scales, and high-contrast accessibility.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Responsive UI', 'Glassmorphism', 'WCAG AA Accessibility', '3D Perspective'],
    colorPreset: 'cyan',
    highlights: ['Mobile Touch Optimizations', '3D Perspective Hover Cards', 'Dynamic Color Filters']
  }
];

export const ShowcaseSlider = () => {
  const [slides, setSlides] = useState(INITIAL_SLIDES);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  // Interactive Color Filter State
  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(100);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [presetColor, setPresetColor] = useState('default'); // 'default', 'cyber', 'emerald', 'gold', 'neon', 'violet', 'sepia'

  // Add Custom Slide Modal State
  const [isAddSlideOpen, setIsAddSlideOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Custom Work');
  const [newDescription, setNewDescription] = useState('');
  const [newImage, setNewImage] = useState('');
  const [newTags, setNewTags] = useState('React, Firebase, 3D');
  const [savingSlide, setSavingSlide] = useState(false);

  // 3D Tilt Card Ref & State
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Fetch extra slides from Firebase on mount
  useEffect(() => {
    const loadFirebaseSlides = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'slides'));
        if (!snapshot.empty) {
          const fbSlides = snapshot.docs.map(docSnap => ({
            id: docSnap.id,
            ...docSnap.data()
          }));
          setSlides([...INITIAL_SLIDES, ...fbSlides]);
        }
      } catch (err) {
        console.warn('Firebase slides fetch note:', err);
      }
    };
    loadFirebaseSlides();
  }, []);

  // Auto-play timer
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        handleNextSlide();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSlideIndex, slides.length]);

  const filteredSlides = activeCategory === 'All'
    ? slides
    : slides.filter(s => s.category === activeCategory);

  const activeSlide = filteredSlides[currentSlideIndex % filteredSlides.length] || slides[0];

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % filteredSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + filteredSlides.length) % filteredSlides.length);
  };

  // Handle 3D Mouse Tilt Effect
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: -(y / rect.height) * 15,
      y: (x / rect.width) * 15
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Add custom slide to Firebase Firestore
  const handleAddSlideSubmit = async (e) => {
    e.preventDefault();
    if (!newTitle || !newDescription || !newImage) return;

    setSavingSlide(true);
    const tagsArr = newTags.split(',').map(t => t.trim());

    const createdSlide = {
      title: newTitle,
      category: newCategory,
      description: newDescription,
      image: newImage,
      tags: tagsArr,
      colorPreset: 'cyan',
      highlights: ['Custom Firebase Slide', 'AJAX Synchronized', '3D Enabled'],
      createdAt: new Date().toISOString()
    };

    try {
      const docRef = await addDoc(collection(db, 'slides'), {
        ...createdSlide,
        serverTimestamp: serverTimestamp()
      });
      const slideWithId = { id: docRef.id, ...createdSlide };
      setSlides(prev => [slideWithId, ...prev]);
      setCurrentSlideIndex(0);
      setIsAddSlideOpen(false);

      // Reset form
      setNewTitle('');
      setNewDescription('');
      setNewImage('');
    } catch (err) {
      console.error('Error adding slide:', err);
      // Fallback local append
      const slideWithId = { id: `SLIDE-${Date.now()}`, ...createdSlide };
      setSlides(prev => [slideWithId, ...prev]);
      setCurrentSlideIndex(0);
      setIsAddSlideOpen(false);
    } finally {
      setSavingSlide(false);
    }
  };

  // Calculate CSS Filter string
  let filterCss = `hue-rotate(${hue}deg) saturate(${saturation}%) brightness(${brightness}%) contrast(${contrast}%)`;
  if (presetColor === 'cyber') filterCss += ' hue-rotate(180deg) saturate(160%)';
  if (presetColor === 'emerald') filterCss += ' hue-rotate(90deg) saturate(180%)';
  if (presetColor === 'gold') filterCss += ' hue-rotate(40deg) saturate(150%) brightness(110%)';
  if (presetColor === 'neon') filterCss += ' hue-rotate(300deg) saturate(200%)';
  if (presetColor === 'violet') filterCss += ' hue-rotate(240deg) saturate(170%)';
  if (presetColor === 'sepia') filterCss += ' sepia(80%) saturate(140%)';

  const categories = ['All', 'Architecture', 'Cloud Database', 'Relational SQL', '3D Graphics', 'Client Portal', 'UI/UX Design'];

  return (
    <section className="py-16 px-4 lg:px-8 relative z-20">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-indigo-500/20 pb-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>Dynamic AJAX Slide Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
              Interactive 3D Technology Slides
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Seamless client-side transitions without page reload. Filter by tech category, tweak image color dynamics, or add custom slides directly to Firebase Firestore.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddSlideOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Slide</span>
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-500/30 text-cyan-300 text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
              <span className="hidden sm:inline">{isPlaying ? 'Pause Auto' : 'Play Slides'}</span>
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setCurrentSlideIndex(0);
              }}
              className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 shadow-md shadow-cyan-500/20 font-bold'
                  : 'bg-indigo-950/40 text-slate-300 hover:text-white border border-indigo-500/20 hover:border-indigo-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* IMAGE COLOR FILTER CONTROLS TOOLBAR */}
        <div className="p-4 rounded-2xl bg-indigo-950/50 border border-indigo-500/30 space-y-3 backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-cyan-300 font-bold">
              <Palette className="w-4 h-4 text-cyan-400" />
              <span>3D Image Color Customizer Engine</span>
              <span className="text-[10px] text-slate-400 font-normal hidden md:inline">
                (Changes apply live to slide graphics)
              </span>
            </div>

            {/* Presets */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
              {[
                { id: 'default', label: 'Original' },
                { id: 'cyber', label: 'Cyber Cyan' },
                { id: 'emerald', label: 'Matrix Green' },
                { id: 'gold', label: 'Royal Gold' },
                { id: 'neon', label: 'Crimson Neon' },
                { id: 'violet', label: 'Electric Purple' },
                { id: 'sepia', label: 'Sepia Vintage' }
              ].map(p => (
                <button
                  key={p.id}
                  onClick={() => setPresetColor(p.id)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all ${
                    presetColor === p.id
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold'
                      : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs pt-2 border-t border-indigo-500/10">
            <div>
              <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                <span>Hue Shift</span>
                <span className="font-mono text-cyan-400">{hue}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={hue}
                onChange={(e) => { setHue(e.target.value); setPresetColor('custom'); }}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                <span>Saturation</span>
                <span className="font-mono text-emerald-400">{saturation}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="250"
                value={saturation}
                onChange={(e) => { setSaturation(e.target.value); setPresetColor('custom'); }}
                className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                <span>Brightness</span>
                <span className="font-mono text-amber-400">{brightness}%</span>
              </div>
              <input
                type="range"
                min="70"
                max="140"
                value={brightness}
                onChange={(e) => { setBrightness(e.target.value); setPresetColor('custom'); }}
                className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                <span>Contrast</span>
                <span className="font-mono text-purple-400">{contrast}%</span>
              </div>
              <input
                type="range"
                min="70"
                max="150"
                value={contrast}
                onChange={(e) => { setContrast(e.target.value); setPresetColor('custom'); }}
                className="w-full accent-purple-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* MAIN SLIDE CAROUSEL DISPLAY (3D Perspective Tilt Card) */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: tilt.x === 0 ? 'transform 0.5s ease-out' : 'none'
          }}
          className="relative rounded-3xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-indigo-950/90 border border-indigo-500/30 p-6 sm:p-10 shadow-2xl shadow-indigo-950/60 overflow-hidden group transition-all duration-300"
        >
          {/* Glass Specular Reflection Gloss */}
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-white/5 to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Info Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold uppercase">
                  {activeSlide.category}
                </span>
                <span className="text-slate-400 text-xs font-mono">
                  Slide {currentSlideIndex + 1} of {filteredSlides.length}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {activeSlide.title}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {activeSlide.description}
              </p>

              {/* Feature Bullet Points */}
              {activeSlide.highlights && (
                <div className="space-y-2 pt-2">
                  {activeSlide.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {activeSlide.tags && activeSlide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-xl bg-indigo-900/60 border border-indigo-500/30 text-xs font-mono text-cyan-300 shadow-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={handlePrevSlide}
                  className="p-3 rounded-2xl bg-indigo-950 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 border border-indigo-500/30 transition-all shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Progress Indicators */}
                <div className="flex items-center gap-1.5 flex-1">
                  {filteredSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlideIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentSlideIndex % filteredSlides.length
                          ? 'w-8 bg-cyan-400'
                          : 'w-2 bg-slate-800 hover:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNextSlide}
                  className="p-3 rounded-2xl bg-indigo-950 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 border border-indigo-500/30 transition-all shadow-lg"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

            {/* Right 3D Image Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden border border-indigo-500/40 shadow-2xl bg-slate-950 group-hover:shadow-cyan-500/20 transition-all">
                
                {/* Image with Live Dynamic Color Filter */}
                <img
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  referrerPolicy="no-referrer"
                  style={{ filter: filterCss }}
                  className="w-full h-64 sm:h-80 object-cover transform transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                {/* Floating 3D Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-indigo-500/30 flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span className="font-semibold text-slate-200">3D Depth Graphics Frame</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold">
                    AJAX Active
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>

      {/* ADD CUSTOM SLIDE MODAL */}
      {isAddSlideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-2xl animate-in fade-in">
          <div className="max-w-lg w-full rounded-3xl bg-slate-900 border border-indigo-500/40 p-6 sm:p-8 space-y-5 text-white relative shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <Plus className="w-5 h-5" />
                <span>Add Custom Slide to Firebase</span>
              </div>
              <button
                onClick={() => setIsAddSlideOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSlideSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Slide Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. AI-Powered Smart Recommendation Engine"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none focus:border-cyan-500"
                  >
                    <option value="Architecture">Architecture</option>
                    <option value="Cloud Database">Cloud Database</option>
                    <option value="Relational SQL">Relational SQL</option>
                    <option value="3D Graphics">3D Graphics</option>
                    <option value="Custom Work">Custom Work</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Tags (Comma separated)</label>
                  <input
                    type="text"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    placeholder="React, AI, Firebase"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Image URL</label>
                <input
                  type="url"
                  required
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none focus:border-cyan-500 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  required
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Explain the technical feature or project highlight..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none focus:border-cyan-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={savingSlide}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-50"
              >
                {savingSlide ? 'Syncing Slide to Firebase...' : 'Save & Publish Slide'}
              </button>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
