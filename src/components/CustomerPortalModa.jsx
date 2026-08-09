import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Mail,
  Lock,
  LogOut,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Heart,
  Palette,
  Package,
  Key,
  Database,
  ArrowRight,
  UserCheck,
  Zap,
  AlertCircle
} from 'lucide-react';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  query,
  where
} from 'firebase/firestore';
import app, { db } from '../firebase.js';

export const CustomerPortalModal = ({
  isOpen,
  onClose,
  currentUser,
  setCurrentUser,
  activeTheme,
  onSelectTheme
}) => {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'profile'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [userOrders, setUserOrders] = useState([]);
  const [favoriteProjects, setFavoriteProjects] = useState([]);
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'favorites' | 'settings'

  const auth = getAuth(app);

  // Monitor Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch or create profile doc in Firestore
        try {
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const docSnap = await getDoc(userDocRef);

          let profileData = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || email.split('@')[0] || 'Client Member',
            company: company || 'Enterprise Client',
            role: 'Valued Client',
            createdAt: new Date().toISOString()
          };

          if (docSnap.exists()) {
            profileData = { ...profileData, ...docSnap.data() };
          } else {
            await setDoc(userDocRef, profileData);
          }

          setCurrentUser(profileData);
          setAuthMode('profile');
          fetchUserOrders(firebaseUser.email);
        } catch (err) {
          console.warn('Firestore profile read error:', err);
          const fallbackUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || 'Client Member',
            company: 'Tech Partner',
            role: 'Client'
          };
          setCurrentUser(fallbackUser);
          setAuthMode('profile');
        }
      } else {
        if (!currentUser?.isGuest) {
          setCurrentUser(null);
          setAuthMode('login');
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const fetchUserOrders = async (userEmail) => {
    try {
      const q = query(collection(db, 'orders'), where('clientEmail', '==', userEmail));
      const querySnapshot = await getDocs(q);
      const ordersList = querySnapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setUserOrders(ordersList);
    } catch (err) {
      console.warn('User orders query fallback:', err);
    }
  };

  if (!isOpen) return null;

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setLoading(true);

    try {
      if (authMode === 'signup') {
        if (!email || !password || !fullName) {
          throw new Error('Please fill in all required fields.');
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        const profileData = {
          uid: user.uid,
          email: user.email,
          displayName: fullName,
          company: company || 'Freelance Client',
          role: 'Registered Client',
          createdAt: new Date().toISOString()
        };

        // Save profile to Firestore
        await setDoc(doc(db, 'users', user.uid), profileData);
        setCurrentUser(profileData);
        setSuccessMessage('Account created and saved to Firebase Firestore!');
        setAuthMode('profile');
      } else {
        if (!email || !password) {
          throw new Error('Email and password required.');
        }
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        setSuccessMessage('Logged in successfully!');
        setAuthMode('profile');
      }
    } catch (err) {
      console.error('Auth error:', err);
      setErrorMessage(err.message.replace('Firebase:', '').trim());
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setLoading(true);
    const guestUser = {
      uid: `GUEST-${Math.floor(1000 + Math.random() * 9000)}`,
      email: 'demo.client@freelance.io',
      displayName: 'Alex Rivera (Demo Client)',
      company: 'Nexus Innovations',
      role: 'VIP Client (Guest Mode)',
      isGuest: true
    };

    try {
      // Save guest record to Firestore
      await setDoc(doc(db, 'users', guestUser.uid), {
        ...guestUser,
        savedAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Firestore guest sync:', err);
    }

    setCurrentUser(guestUser);
    setAuthMode('profile');
    setUserOrders([
      {
        id: 'ORD-8492',
        projectType: 'Fullstack React + Firebase',
        estimatedPrice: 1450,
        status: 'in_progress',
        createdAt: new Date().toISOString()
      }
    ]);
    setLoading(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn('Logout error', e);
    }
    setCurrentUser(null);
    setAuthMode('login');
    setSuccessMessage('Logged out successfully.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-2xl overflow-y-auto animate-in fade-in">
      <div className="max-w-xl w-full my-auto rounded-3xl bg-slate-900/90 border border-indigo-500/30 p-6 sm:p-8 space-y-6 shadow-2xl shadow-indigo-950/50 relative text-white">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 text-cyan-400 border border-cyan-500/30">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
                {currentUser ? 'Customer Account Portal' : authMode === 'signup' ? 'Create Client Account' : 'Customer Login'}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {currentUser ? 'Manage orders, favorites, and Firebase sync profile' : 'Access your project orders and saved Firebase profile'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications / Alerts */}
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* LOGGED IN / PROFILE VIEW */}
        {currentUser && authMode === 'profile' ? (
          <div className="space-y-6">
            
            {/* User Profile Badge Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/60 to-slate-900 border border-indigo-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 font-extrabold text-slate-950 flex items-center justify-center text-lg shadow-lg">
                  {currentUser.displayName ? currentUser.displayName[0].toUpperCase() : 'C'}
                </div>
                <div>
                  <h3 className="font-bold text-white text-base flex items-center gap-2">
                    {currentUser.displayName || 'Client Member'}
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      Firebase Verified
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">{currentUser.email}</p>
                  <p className="text-[11px] text-cyan-400 font-medium mt-0.5">{currentUser.company || 'Enterprise Partner'}</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-rose-950/40 text-slate-300 hover:text-rose-300 border border-slate-700 hover:border-rose-500/30 text-xs font-semibold transition-all self-start sm:self-auto"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs">
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-3.5 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'orders'
                    ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                <span>My Active Orders ({userOrders.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`px-3.5 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'settings'
                    ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Color Theme</span>
              </button>
            </div>

            {/* TAB CONTENTS */}
            {activeTab === 'orders' && (
              <div className="space-y-3">
                {userOrders.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-400 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-2">
                    <Package className="w-8 h-8 mx-auto text-slate-600" />
                    <p>No active project orders found under {currentUser.email}.</p>
                    <p className="text-[11px] text-cyan-400">Place an order using the "Place Order" button on the main page to track live build stages!</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {userOrders.map((ord) => (
                      <div key={ord.id} className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-mono font-bold text-cyan-400">{ord.id}</span>
                          <h4 className="font-semibold text-white mt-0.5">{ord.projectType}</h4>
                          <span className="text-[10px] text-slate-400">${ord.estimatedPrice} • Firebase Synced</span>
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 uppercase">
                          {ord.status || 'In Progress'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-3 font-sans text-xs">
                <h4 className="font-bold text-slate-300">Choose Workspace Color Accent</h4>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'cyan', name: 'Cyberpunk Cyan', color: 'bg-cyan-500' },
                    { id: 'emerald', name: 'Emerald Matrix', color: 'bg-emerald-500' },
                    { id: 'purple', name: 'Deep Violet', color: 'bg-purple-500' },
                    { id: 'amber', name: 'Royal Amber', color: 'bg-amber-500' },
                    { id: 'rose', name: 'Sunset Rose', color: 'bg-rose-500' },
                    { id: 'indigo', name: 'Indigo Night', color: 'bg-indigo-500' }
                  ].map((thm) => (
                    <button
                      key={thm.id}
                      onClick={() => onSelectTheme && onSelectTheme(thm.id)}
                      className={`p-3 rounded-xl border flex items-center gap-2 transition-all ${
                        activeTheme === thm.id
                          ? 'border-cyan-400 bg-cyan-500/10 text-white font-bold'
                          : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-white'
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 rounded-full ${thm.color}`} />
                      <span className="text-[11px]">{thm.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>
        ) : (
          /* AUTH FORM: LOGIN / SIGNUP */
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            
            {authMode === 'signup' && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-cyan-400" /> Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white text-xs outline-none"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> Client Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. sarah@enterprise.com"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white text-xs outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-cyan-400" /> Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white text-xs outline-none"
              />
            </div>

            {authMode === 'signup' && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Company / Organization (Optional)</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Nexus Tech Studios"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-white text-xs outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-50"
            >
              {loading ? 'Authenticating with Firebase...' : authMode === 'signup' ? 'Create Account & Sync to Firebase' : 'Log In to Client Portal'}
            </button>

            <div className="flex items-center justify-between text-xs pt-2 text-slate-400 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                className="text-cyan-400 hover:underline font-semibold"
              >
                {authMode === 'login' ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
              </button>

              <button
                type="button"
                onClick={handleGuestLogin}
                className="text-amber-400 hover:underline font-semibold flex items-center gap-1"
              >
                <Zap className="w-3 h-3" /> Quick Demo Client Mode
              </button>
            </div>

          </form>
        )}

        {/* Footer info */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-800/80">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Protected by Firebase Auth & Firestore Rules
          </span>
          <span>Database ID: freelancing-54747</span>
        </div>

      </div>
    </div>
  );
};
