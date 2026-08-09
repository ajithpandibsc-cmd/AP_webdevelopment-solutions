import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, RefreshCw, Edit3, Save, Search, Terminal, Database } from 'lucide-react';

export const AdminPortal = ({ isOpen, onClose, onOpenMSSQLStudio }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [editStatus, setEditStatus] = useState('pending');
  const [editNotes, setEditNotes] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchFilter, setSearchFilter] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadOrders();
    }
  }, [isOpen]);

  const loadOrders = async () => {
    setLoading(true);
    let serverOrders = [];
    try {
      const res = await fetch('/api/orders');
      const contentType = res.headers.get('content-type') || '';
      let data = null;
      try {
        const text = await res.text();
        if (text && contentType.includes('application/json')) {
          data = JSON.parse(text);
        }
      } catch (jsonErr) {
        console.warn('Admin orders fetch non-JSON response:', jsonErr);
      }
      if (res.ok && data) {
        serverOrders = data.orders || [];
      }
    } catch (err) {
      console.error('Error loading admin server orders:', err);
    }

    let localOrders = [];
    try {
      localOrders = JSON.parse(localStorage.getItem('ap_orders') || '[]');
    } catch (e) {
      console.warn('LocalStorage admin orders note:', e);
    }

    // Combine and deduplicate by ID
    const mergedMap = new Map();
    localOrders.forEach(o => mergedMap.set(o.id.toUpperCase(), o));
    serverOrders.forEach(o => mergedMap.set(o.id.toUpperCase(), o));

    setOrders(Array.from(mergedMap.values()));
    setLoading(false);
  };

  if (!isOpen) return null;

  const handleStartEdit = (ord) => {
    setEditingOrderId(ord.id);
    setEditStatus(ord.status);
    setEditNotes(ord.developerNotes || '');
  };

  const handleSaveEdit = async (orderId) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editStatus,
          developerNotes: editNotes
        })
      });

      const contentType = res.headers.get('content-type') || '';
      let data = null;
      try {
        const text = await res.text();
        if (text && contentType.includes('application/json')) {
          data = JSON.parse(text);
        }
      } catch (e) {
        console.warn('Order edit patch non-JSON response:', e);
      }

      if (res.ok && data && data.order) {
        setOrders(orders.map(o => o.id === orderId ? data.order : o));
        setEditingOrderId(null);
      }
    } catch (err) {
      console.error('Error updating order:', err);
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchesStatus = filterStatus === 'all' || o.status === filterStatus;
    const matchesSearch = !searchFilter.trim() ||
      o.id.toLowerCase().includes(searchFilter.toLowerCase()) ||
      o.clientName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      o.clientEmail.toLowerCase().includes(searchFilter.toLowerCase()) ||
      o.projectType.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-xl overflow-y-auto animate-in fade-in">
      <div className="max-w-4xl w-full my-auto rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl relative text-white max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Freelancer Order Management Portal</h2>
              <p className="text-xs text-slate-400">Review incoming client requests, update development phases, & add technical notes.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="reviewed">Reviewed</option>
              <option value="in_progress">In Progress</option>
              <option value="testing">Testing</option>
              <option value="completed">Completed</option>
            </select>

            {onOpenMSSQLStudio && (
              <button
                onClick={onOpenMSSQLStudio}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 text-cyan-300 hover:text-white text-xs font-bold transition-all shadow-md"
              >
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>MSSQL Studio</span>
              </button>
            )}

            <button
              onClick={loadOrders}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Orders Table List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs rounded-2xl bg-slate-950 border border-slate-800">
              No client orders found matching criteria.
            </div>
          ) : (
            filteredOrders.map((ord) => {
              const isEditing = editingOrderId === ord.id;
              return (
                <div
                  key={ord.id}
                  className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 hover:border-slate-700 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-cyan-400 text-sm">{ord.id}</span>
                        <span className="text-xs text-slate-400 font-semibold">• {ord.clientName}</span>
                        {ord.clientCompany && (
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                            {ord.clientCompany}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-300 font-medium">{ord.clientEmail} | {ord.clientPhone || 'No Phone'}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-emerald-400 font-bold">${ord.estimatedPrice}</span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase">
                        {ord.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Order Specifications */}
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-slate-400 font-semibold">Project Type: </span>
                      <span className="text-white font-medium">{ord.projectType}</span>
                    </div>

                    <div>
                      <span className="text-slate-400 font-semibold">Required Stack: </span>
                      <span className="inline-flex flex-wrap gap-1">
                        {ord.selectedStack.map(s => (
                          <span key={s} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-cyan-300 uppercase">
                            {s}
                          </span>
                        ))}
                      </span>
                    </div>

                    <p className="p-3 rounded-xl bg-slate-900/80 text-slate-300 text-xs border border-slate-800/80 leading-relaxed">
                      {ord.projectScope}
                    </p>
                  </div>

                  {/* Inline Status & Note Edit Form */}
                  {isEditing ? (
                    <div className="p-4 rounded-xl bg-slate-900 border border-cyan-500/50 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] uppercase font-mono text-slate-400 mb-1">Update Status</label>
                          <select
                            value={editStatus}
                            onChange={(e) => setEditStatus(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
                          >
                            <option value="pending">Pending</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="in_progress">In Progress</option>
                            <option value="testing">Testing</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono text-slate-400 mb-1">Developer Work Log / Notes</label>
                          <input
                            type="text"
                            value={editNotes}
                            onChange={(e) => setEditNotes(e.target.value)}
                            placeholder="e.g. MS SQL Schema drafted, Express API auth guards complete..."
                            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingOrderId(null)}
                          className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs text-slate-300"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(ord.id)}
                          className="px-4 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Save Changes</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between pt-1">
                      <div className="text-[11px] text-slate-400 font-mono">
                        Notes: {ord.developerNotes || 'No notes added.'}
                      </div>
                      <button
                        onClick={() => handleStartEdit(ord)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs text-cyan-300 border border-slate-800 font-semibold"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Update Order</span>
                      </button>
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
