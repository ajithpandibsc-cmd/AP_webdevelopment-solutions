import React, { useState, useEffect } from 'react';
import { X, Sparkles, Check, Send, AlertCircle, PhoneCall, Bell } from 'lucide-react';
import { db } from '../firebase.js';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import {
  playOrderNotificationSound,
  sendSystemNotification,
  sendWhatsAppNotification
} from '../utils/notification.js';

export const OrderModal = ({
  isOpen,
  onClose,
  selectedPackage,
  onOrderSuccess
}) => {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [projectType, setProjectType] = useState('Fullstack Application');
  const [selectedStack, setSelectedStack] = useState(['react', 'nodejs', 'express']);
  const [budgetRange, setBudgetRange] = useState('$1,500 - $3,000');
  const [deadline, setDeadline] = useState('2-3 Weeks');
  const [projectScope, setProjectScope] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState([
    'Responsive Mobile Layout',
    'REST API Backend'
  ]);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (selectedPackage) {
      setProjectType(selectedPackage.title);
      setSelectedStack(selectedPackage.featuredStack);
      setProjectScope(`Interested in ordering ${selectedPackage.title} package ($${selectedPackage.basePrice}). Please review requirements.`);
    }
  }, [selectedPackage]);

  if (!isOpen) return null;

  const toggleStack = (stackKey) => {
    if (selectedStack.includes(stackKey)) {
      if (selectedStack.length > 1) {
        setSelectedStack(selectedStack.filter(s => s !== stackKey));
      }
    } else {
      setSelectedStack([...selectedStack, stackKey]);
    }
  };

  const toggleFeature = (feature) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  // Dynamic price calculation estimate
  const baseRate = selectedPackage ? selectedPackage.basePrice : 1200;
  const stackAddons = selectedStack.length * 150;
  const featureAddons = selectedFeatures.length * 100;
  const estimatedPrice = baseRate + stackAddons + featureAddons;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!clientName.trim() || !clientEmail.trim() || !projectScope.trim()) {
      setErrorMessage('Please fill in your Name, Email, and Project Description.');
      return;
    }

    setLoading(true);

    const generatedOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const phoneInput = clientPhone.trim() || '+91 6369647192';

    const localOrder = {
      id: generatedOrderId,
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      clientCompany: clientCompany.trim(),
      clientPhone: phoneInput,
      projectType,
      selectedStack,
      budgetRange,
      deadline,
      projectScope: projectScope.trim(),
      featuresRequested: selectedFeatures,
      estimatedPrice,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      developerNotes: 'Order received. Awaiting initial technical review.'
    };

    let finalOrder = localOrder;

    try {
      // 1. Try saving to Firebase Firestore
      try {
        const docRef = await addDoc(collection(db, "orders"), {
          ...localOrder,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        if (docRef && docRef.id) {
          finalOrder.firestoreId = docRef.id;
        }
      } catch (fsErr) {
        console.warn('Firestore order save note:', fsErr);
      }

      // 2. Try saving to backend Express server API safely
      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(localOrder)
        });

        const contentType = res.headers.get('content-type') || '';
        let data = null;

        try {
          const responseText = await res.text();
          if (responseText && contentType.includes('application/json')) {
            data = JSON.parse(responseText);
          }
        } catch (jsonErr) {
          console.warn('Server endpoint non-JSON response body:', jsonErr);
        }

        if (res.ok && data && data.order) {
          finalOrder = data.order;
        } else {
          console.warn('Server endpoint non-JSON response or status:', res.status);
        }
      } catch (apiErr) {
        console.warn('Server API endpoint note:', apiErr);
      }

      // 3. Save to localStorage (ap_orders) for local persistence
      try {
        const existingOrders = JSON.parse(localStorage.getItem('ap_orders') || '[]');
        const updatedList = [finalOrder, ...existingOrders.filter(o => o.id !== finalOrder.id)];
        localStorage.setItem('ap_orders', JSON.stringify(updatedList));
      } catch (lsErr) {
        console.warn('localStorage save note:', lsErr);
      }

      // 4. Trigger Instant Phone / Device Notifications
      // a) Play chime sound alert
      playOrderNotificationSound();

      // b) Trigger System Web Push Notification
      sendSystemNotification(
        '🚀 Order Placed Successfully!',
        `Order ${finalOrder.id} received from ${finalOrder.clientName} ($${finalOrder.estimatedPrice})`
      );

      // c) Auto-trigger WhatsApp notification dispatch to phone +91 6369647192 or client phone
      sendWhatsAppNotification(finalOrder, phoneInput.includes('6369647192') ? '916369647192' : phoneInput);

      // 5. Notify Parent & Close Modal
      onOrderSuccess(finalOrder);
      onClose();

    } catch (err) {
      console.error('Order submission fallback execution:', err);
      // Fail-safe: ensure order is placed regardless of network state
      onOrderSuccess(finalOrder);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const allFeaturesList = [
    'Responsive Mobile Layout',
    'User Auth & Roles',
    'Firebase Firestore Sync',
    'MS SQL Relational Schema',
    'Admin Control Panel',
    'Interactive 3D / Animations',
    'Payment Gateway Integration',
    'Export Data to PDF/Excel'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-xl overflow-y-auto animate-in fade-in">
      <div className="max-w-3xl w-full my-auto rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl relative text-white max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">Send Details & Place Order</h2>
              <p className="text-xs text-slate-400">Fill in your specifications to submit your web development project request.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Step 1: Client Information */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">1. Client Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Alex Johnson"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Your Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Company / Project Name</label>
                <input
                  type="text"
                  placeholder="e.g., Nexus Labs"
                  value={clientCompany}
                  onChange={(e) => setClientCompany(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">WhatsApp / Phone Number</label>
                <input
                  type="text"
                  placeholder="+1 (555) 019-2834"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white outline-none"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Tech Stack Selection */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">2. Select Technologies Required</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: 'react', name: 'React 19', color: 'text-cyan-400' },
                { id: 'nodejs', name: 'Node.js', color: 'text-emerald-400' },
                { id: 'express', name: 'Express API', color: 'text-slate-200' },
                { id: 'firebase', name: 'Firebase', color: 'text-amber-400' },
                { id: 'mssql', name: 'MS SQL', color: 'text-rose-400' }
              ].map((tech) => {
                const active = selectedStack.includes(tech.id);
                return (
                  <button
                    type="button"
                    key={tech.id}
                    onClick={() => toggleStack(tech.id)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                      active
                        ? 'bg-slate-950 border-cyan-500 text-white shadow-md'
                        : 'bg-slate-950/50 border-slate-800/80 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className={tech.color}>{tech.name}</span>
                    {active && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Requested Features Checkboxes */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">3. Desired Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {allFeaturesList.map((feature) => {
                const isChecked = selectedFeatures.includes(feature);
                return (
                  <button
                    type="button"
                    key={feature}
                    onClick={() => toggleFeature(feature)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-medium flex items-center gap-2 transition-all ${
                      isChecked
                        ? 'bg-cyan-950/30 border-cyan-500/80 text-cyan-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      isChecked ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-slate-700'
                    }`}>
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span>{feature}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Scope & Budget */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">4. Project Specifications & Description *</h3>
            <textarea
              required
              rows={4}
              placeholder="Describe your website goals, design preferences, database requirements (Firebase / MS SQL), and any reference links..."
              value={projectScope}
              onChange={(e) => setProjectScope(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white outline-none"
            />
          </div>

          {/* Budget & Timeline Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Target Budget Range</label>
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
              >
                <option value="$500 - $1,500">$500 - $1,500 (Basic React SPA)</option>
                <option value="$1,500 - $3,000">$1,500 - $3,000 (Fullstack React + Node + Firebase)</option>
                <option value="$3,000 - $5,000">$3,000 - $5,000 (Enterprise React + Express + MS SQL)</option>
                <option value="$5,000+">$5,000+ (Custom Enterprise Suite)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Expected Timeline</label>
              <select
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
              >
                <option value="1 Week">1 Week (Urgent Sprint)</option>
                <option value="2-3 Weeks">2-3 Weeks (Standard)</option>
                <option value="1 Month">1 Month (Detailed Specs)</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>
          </div>

          {/* Estimated Cost Summary */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Estimated Order Price</span>
              <span className="text-xl font-black text-emerald-400 font-mono">${estimatedPrice}</span>
            </div>
            <span className="text-[10px] text-slate-500 font-medium max-w-xs text-right">
              Final quote will be verified upon technical review.
            </span>
          </div>

          {/* Submit CTA Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 font-bold text-xs text-white shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span>Submitting Order...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Details & Create Order</span>
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
