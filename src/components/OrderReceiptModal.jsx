import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Copy, Clock, ArrowRight, MessageCircle, Bell } from 'lucide-react';
import { sendWhatsAppNotification, playOrderNotificationSound } from '../utils/notification.js';

export const OrderReceiptModal = ({
  order,
  onClose,
  onTrackOrder
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (order) {
      // Fire celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Fallback silently if canvas confetti unmounted
      }
    }
  }, [order]);

  if (!order) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppAlert = () => {
    playOrderNotificationSound();
    sendWhatsAppNotification(order, order.clientPhone || '916369647192');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl animate-in fade-in">
      <div className="max-w-lg w-full rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl relative text-white">
        
        {/* Header Icon */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-500/10">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black">Order Placed Successfully!</h2>
          <p className="text-xs text-slate-400">Your web development project details have been received.</p>
        </div>

        {/* Phone Notification Badge */}
        <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-emerald-300 font-semibold">
            <Bell className="w-4 h-4 text-emerald-400 shrink-0 animate-bounce" />
            <span>Phone Alert Dispatched to {order.clientPhone || '+91 6369647192'}</span>
          </div>
          <button
            onClick={handleWhatsAppAlert}
            className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-extrabold flex items-center gap-1.5 shrink-0 shadow-lg"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </button>
        </div>

        {/* Order ID Copy Box */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono text-slate-400 block">Your Unique Order Reference ID</span>
            <span className="text-xl font-mono font-bold text-cyan-400">{order.id}</span>
          </div>
          <button
            onClick={handleCopyId}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <Copy className="w-3.5 h-3.5 text-cyan-400" />
            <span>{copied ? 'Copied!' : 'Copy ID'}</span>
          </button>
        </div>

        {/* Receipt Details List */}
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Client Name:</span>
              <span className="font-semibold text-white">{order.clientName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Client Email:</span>
              <span className="font-semibold text-white">{order.clientEmail}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Phone / WhatsApp:</span>
              <span className="font-semibold text-emerald-300">{order.clientPhone || '+91 6369647192'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Project Type:</span>
              <span className="font-semibold text-cyan-300">{order.projectType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Target Deadline:</span>
              <span className="font-semibold text-amber-300">{order.deadline}</span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-2">
              <span className="text-slate-400">Estimated Price:</span>
              <span className="font-bold text-emerald-400 font-mono">${order.estimatedPrice}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-cyan-200 flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Status: <strong className="text-white">Awaiting Technical Review (&lt; 2 hours)</strong></span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => {
              onTrackOrder(order.id);
              onClose();
            }}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 font-bold text-xs text-white shadow-lg flex items-center justify-center gap-2"
          >
            <span>Track Order Status Live</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-semibold"
          >
            Close Receipt
          </button>
        </div>

      </div>
    </div>
  );
};
