import React, { useState, useEffect } from 'react';
import { X, Search, CheckCircle2, AlertCircle, RefreshCw, MessageSquare, Send, ShieldCheck } from 'lucide-react';

export const OrderTrackerModal = ({
  isOpen,
  onClose,
  initialOrderId = ''
}) => {
  const [searchQuery, setSearchQuery] = useState(initialOrderId);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [followUpMsg, setFollowUpMsg] = useState('');
  const [msgSent, setMsgSent] = useState(false);

  useEffect(() => {
    if (initialOrderId) {
      setSearchQuery(initialOrderId);
      fetchOrder(initialOrderId);
    }
  }, [initialOrderId]);

  if (!isOpen) return null;

  const fetchOrder = async (idOrEmail) => {
    const term = idOrEmail.trim().toLowerCase();
    if (!term) return;
    setLoading(true);
    setErrorMsg('');
    setOrder(null);

    // 1. Try Local Storage first
    try {
      const localOrders = JSON.parse(localStorage.getItem('ap_orders') || '[]');
      const foundLocal = localOrders.find(
        o => o.id.toLowerCase() === term || (o.clientEmail && o.clientEmail.toLowerCase() === term)
      );
      if (foundLocal) {
        setOrder(foundLocal);
        setLoading(false);
        return;
      }
    } catch (e) {
      console.warn('LocalStorage search note:', e);
    }

    // 2. Try Server API
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(term)}`);
      const contentType = res.headers.get('content-type') || '';
      let data = null;
      if (res.ok && contentType.includes('application/json')) {
        try {
          const text = await res.text();
          if (text) {
            data = JSON.parse(text);
          }
        } catch (e) {
          console.warn('Order lookup non-JSON response:', e);
        }
      }
      if (data && data.order) {
        setOrder(data.order);
        setLoading(false);
        return;
      }
    } catch (err) {
      console.warn('Server API lookup note:', err);
    }

    setErrorMsg('Could not find order. Please verify your Order ID or Email address.');
    setLoading(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchOrder(searchQuery);
  };

  const getStatusStepIndex = (status) => {
    switch (status) {
      case 'pending': return 0;
      case 'reviewed': return 1;
      case 'in_progress': return 2;
      case 'testing': return 3;
      case 'completed': return 4;
      default: return 0;
    }
  };

  const timelineSteps = [
    { title: 'Order Submitted', desc: 'Received & queued' },
    { title: 'Technical Review', desc: 'Architecture & scope confirmed' },
    { title: 'In Development', desc: 'React & backend build' },
    { title: 'QA & Testing', desc: 'Performance & security check' },
    { title: 'Completed', desc: 'Deployed & code delivered' }
  ];

  const handleSendFollowUp = async (e) => {
    e.preventDefault();
    if (!followUpMsg.trim() || !order) return;

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: order.clientName,
          email: order.clientEmail,
          subject: `Follow-up on Order ${order.id}`,
          message: followUpMsg
        })
      });

      setMsgSent(true);
      setFollowUpMsg('');
      setTimeout(() => setMsgSent(false), 4000);
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-xl overflow-y-auto animate-in fade-in">
      <div className="max-w-2xl w-full my-auto rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl relative text-white max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Track Your Order Status</h2>
              <p className="text-xs text-slate-400">Enter your unique Order ID (e.g. ORD-8492) or client email address.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Enter Order ID (e.g. ORD-8492) or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-colors"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span>Lookup</span>
          </button>
        </form>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Order Details Display */}
        {order && (
          <div className="space-y-6 pt-2">
            
            {/* Order Overview Header */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-mono block">Order Reference</span>
                <span className="text-lg font-bold font-mono text-cyan-400">{order.id}</span>
                <p className="text-xs text-slate-300">{order.projectType}</p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-[10px] text-slate-400 block font-mono">Current Status</span>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase">
                  {order.status.replace('_', ' ')}
                </span>
              </div>
            </div>

            {/* Live Progress Timeline */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Development Progress</h3>
              <div className="space-y-2">
                {timelineSteps.map((step, idx) => {
                  const currentIdx = getStatusStepIndex(order.status);
                  const isCompleted = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;

                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${
                        isCurrent
                          ? 'bg-cyan-950/40 border-cyan-500/80 text-cyan-200'
                          : isCompleted
                          ? 'bg-slate-950/80 border-slate-800 text-slate-300'
                          : 'bg-slate-950/30 border-slate-800/40 opacity-40 text-slate-500'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        isCompleted ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-500'
                      }`}>
                        {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-[10px] font-mono">{idx + 1}</span>}
                      </div>

                      <div className="flex-1">
                        <div className="text-xs font-bold">{step.title}</div>
                        <div className="text-[11px] text-slate-400">{step.desc}</div>
                      </div>

                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded bg-cyan-500 text-[10px] font-bold text-slate-950 uppercase animate-pulse">
                          Active Phase
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Developer Notes / Updates Log */}
            {order.developerNotes && (
              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 space-y-1">
                <div className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" />
                  <span>Developer Work Log & Notes:</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{order.developerNotes}</p>
              </div>
            )}

            {/* Send Follow-up Note */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyan-400" />
                <span>Send Note / Update Request regarding this order</span>
              </h4>

              {msgSent && (
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                  Note sent successfully! You will receive a response shortly.
                </div>
              )}

              <form onSubmit={handleSendFollowUp} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask a question or add details to your order..."
                  value={followUpMsg}
                  onChange={(e) => setFollowUpMsg(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-semibold border border-slate-700 flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
