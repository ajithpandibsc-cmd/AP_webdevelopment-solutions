import React, { useState, useEffect } from 'react';
import {
  X,
  Database,
  Play,
  Terminal,
  Table as TableIcon,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  Copy,
  Download,
  Sparkles,
  RotateCcw,
  Zap,
  Code
} from 'lucide-react';
import { executeMSSQLQuery } from '../utils/mssqlFirestoreEngine.js';

export const MSSQLStudioModal = ({ isOpen, onClose }) => {
  const [queryText, setQueryText] = useState(`-- MSSQL T-SQL Query Console for Firebase Firestore
-- Select all orders ordered by status or price
SELECT TOP 10 id, clientName, clientEmail, projectType, estimatedPrice, status 
FROM orders 
WHERE estimatedPrice >= 1000 
ORDER BY estimatedPrice DESC`);

  const [executing, setExecuting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('results'); // 'results' | 'schema' | 'history'

  const sampleQueries = [
    {
      title: "1. Select Pending Orders",
      sql: `SELECT TOP 5 id, clientName, clientEmail, projectType, estimatedPrice, status\nFROM orders\nWHERE status = 'pending'`
    },
    {
      title: "2. Insert New Order",
      sql: `INSERT INTO orders (clientName, clientEmail, projectType, estimatedPrice, status)\nVALUES ('Vertex Enterprise', 'billing@vertex.io', 'Fullstack MS SQL Web App', 2800, 'pending')`
    },
    {
      title: "3. Update Order Status",
      sql: `UPDATE orders\nSET status = 'in_progress', developerNotes = 'Updated via MSSQL T-SQL Studio'\nWHERE id = 'ORD-8492'`
    },
    {
      title: "4. Select Contact Inquiries",
      sql: `SELECT * FROM contact_messages\nWHERE email LIKE '%@%'`
    },
    {
      title: "5. List Database Tables (Firestore Schema)",
      sql: `SELECT * FROM INFORMATION_SCHEMA.TABLES`
    },
    {
      title: "6. Delete Test Record",
      sql: `DELETE FROM orders\nWHERE id = 'ORD-999'`
    }
  ];

  useEffect(() => {
    if (isOpen && !result) {
      handleRunQuery();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleRunQuery = async (customSql) => {
    const sqlToRun = customSql || queryText;
    if (!sqlToRun.trim()) return;

    setExecuting(true);
    setError(null);

    try {
      const res = await executeMSSQLQuery(sqlToRun);
      setResult(res);
      setHistory(prev => [{
        sql: sqlToRun,
        timestamp: new Date().toLocaleTimeString(),
        rows: res.rowsAffected,
        status: 'SUCCESS'
      }, ...prev.slice(0, 15)]);
      setActiveTab('results');
    } catch (err) {
      console.error('MSSQL Query Error:', err);
      setError(err.message || 'Error executing MSSQL query against Firebase.');
      setHistory(prev => [{
        sql: sqlToRun,
        timestamp: new Date().toLocaleTimeString(),
        rows: 0,
        status: 'ERROR'
      }, ...prev.slice(0, 15)]);
    } finally {
      setExecuting(false);
    }
  };

  const exportToCSV = () => {
    if (!result || !result.rows || result.rows.length === 0) return;
    const headers = result.columns.join(',');
    const rows = result.rows.map(r =>
      result.columns.map(col => {
        const val = r[col] ?? '';
        return `"${String(val).replace(/"/g, '""')}"`;
      }).join(',')
    );

    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `mssql_firestore_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-2xl overflow-y-auto animate-in fade-in">
      <div className="max-w-6xl w-full my-auto rounded-3xl bg-slate-900 border border-cyan-500/30 p-5 sm:p-7 space-y-5 shadow-2xl shadow-cyan-950/40 relative text-white max-h-[95vh] flex flex-col">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/10">
              <Database className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Firebase MSSQL Query Studio
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  CONNECTED
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Execute Microsoft SQL Server (T-SQL) queries directly against Firebase Firestorecollections.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleRunQuery()}
              disabled={executing}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-50"
            >
              <Play className={`w-3.5 h-3.5 fill-current ${executing ? 'animate-spin' : ''}`} />
              <span>{executing ? 'Executing...' : 'Run Query (F5)'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick MSSQL Snippet Shortcuts */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-[10px] font-mono uppercase text-slate-400 whitespace-nowrap flex items-center gap-1">
            <Zap className="w-3 h-3 text-amber-400" /> Presets:
          </span>
          {sampleQueries.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQueryText(q.sql);
                handleRunQuery(q.sql);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-cyan-300 font-mono text-[11px] whitespace-nowrap transition-colors"
            >
              {q.title}
            </button>
          ))}
        </div>

        {/* Query Editor Box */}
        <div className="relative rounded-2xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs shadow-inner">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 font-semibold text-cyan-400">
              <Code className="w-3.5 h-3.5" /> T-SQL Command Editor
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQueryText('')}
                className="hover:text-slate-200 transition-colors"
              >
                Clear
              </button>
              <span className="text-slate-600">|</span>
              <button
                onClick={() => handleRunQuery()}
                className="hover:text-cyan-300 font-bold transition-colors"
              >
                Execute
              </button>
            </div>
          </div>

          <textarea
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'F5' || (e.ctrlKey && e.key === 'Enter')) {
                e.preventDefault();
                handleRunQuery();
              }
            }}
            rows={5}
            placeholder="Type your MSSQL query here (e.g., SELECT * FROM orders WHERE status = 'pending')..."
            className="w-full bg-transparent text-cyan-300 font-mono text-xs outline-none resize-none leading-relaxed selection:bg-cyan-500 selection:text-slate-950"
          />
        </div>

        {/* Results / Navigation Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('results')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'results'
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>Query Results</span>
              {result && (
                <span className="px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-[10px]">
                  {result.rowsAffected}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('schema')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'schema'
                  ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Firestore Schema</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'history'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>History</span>
            </button>
          </div>

          {result && result.rows && result.rows.length > 0 && (
            <button
              onClick={exportToCSV}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Export CSV</span>
            </button>
          )}
        </div>

        {/* Tab Content Display */}
        <div className="flex-1 min-h-[220px] max-h-[350px] overflow-auto rounded-2xl bg-slate-950 border border-slate-800 p-4">
          
          {/* Query Results */}
          {activeTab === 'results' && (
            <div className="space-y-3">
              {error && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-rose-200">MSSQL Execution Exception</h4>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed">{error}</p>
                  </div>
                </div>
              )}

              {result && !error && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-900 pb-2">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {result.message}
                    </span>
                    <span className="text-slate-500">
                      Time: <strong className="text-cyan-400">{result.executionTimeMs} ms</strong> | Rows: <strong className="text-cyan-400">{result.rowsAffected}</strong>
                    </span>
                  </div>

                  {result.rows && result.rows.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 bg-slate-900/60 text-cyan-300 uppercase text-[10px] tracking-wider">
                            {result.columns.map(col => (
                              <th key={col} className="p-2.5 font-bold whitespace-nowrap border-r border-slate-800/50 last:border-0">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-900 text-slate-200 text-[11px]">
                          {result.rows.map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                              {result.columns.map(col => (
                                <td key={col} className="p-2.5 border-r border-slate-900/60 last:border-0 max-w-[250px] truncate">
                                  {typeof row[col] === 'object'
                                    ? JSON.stringify(row[col])
                                    : String(row[col] ?? 'NULL')}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="p-8 text-center text-xs text-slate-500 font-mono">
                      Query executed successfully with no returned rows.
                    </div>
                  )}
                </div>
              )}

              {!result && !error && (
                <div className="p-12 text-center text-xs text-slate-500 font-mono flex flex-col items-center justify-center gap-2">
                  <Terminal className="w-8 h-8 text-slate-700 animate-pulse" />
                  <span>Click "Run Query" or pick a preset above to execute MSSQL T-SQL statements.</span>
                </div>
              )}
            </div>
          )}

          {/* Firestore Schema Explorer */}
          {activeTab === 'schema' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-300 uppercase font-mono tracking-wider">
                Firestore Database Collections (Mapped as MSSQL Tables)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
                
                {/* Orders Collection Table */}
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="font-bold text-cyan-400 flex items-center gap-2">
                      <TableIcon className="w-4 h-4 text-cyan-500" /> dbo.orders
                    </span>
                    <button
                      onClick={() => {
                        const sql = `SELECT * FROM orders ORDER BY createdAt DESC`;
                        setQueryText(sql);
                        handleRunQuery(sql);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-cyan-300 hover:bg-slate-700"
                    >
                      Query Table
                    </button>
                  </div>
                  <div className="text-[11px] text-slate-400 space-y-1">
                    <div><span className="text-purple-400">id</span> (VARCHAR 50, PK)</div>
                    <div><span className="text-cyan-300">clientName</span> (NVARCHAR 100)</div>
                    <div><span className="text-cyan-300">clientEmail</span> (NVARCHAR 100)</div>
                    <div><span className="text-cyan-300">projectType</span> (NVARCHAR 100)</div>
                    <div><span className="text-emerald-400">estimatedPrice</span> (DECIMAL 18,2)</div>
                    <div><span className="text-amber-400">status</span> (VARCHAR 30)</div>
                  </div>
                </div>

                {/* Contact Messages Table */}
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="font-bold text-fuchsia-400 flex items-center gap-2">
                      <TableIcon className="w-4 h-4 text-fuchsia-500" /> dbo.contact_messages
                    </span>
                    <button
                      onClick={() => {
                        const sql = `SELECT * FROM contact_messages`;
                        setQueryText(sql);
                        handleRunQuery(sql);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-fuchsia-300 hover:bg-slate-700"
                    >
                      Query Table
                    </button>
                  </div>
                  <div className="text-[11px] text-slate-400 space-y-1">
                    <div><span className="text-purple-400">id</span> (VARCHAR 50, PK)</div>
                    <div><span className="text-cyan-300">name</span> (NVARCHAR 100)</div>
                    <div><span className="text-cyan-300">email</span> (NVARCHAR 100)</div>
                    <div><span className="text-cyan-300">subject</span> (NVARCHAR 200)</div>
                    <div><span className="text-slate-300">message</span> (NVARCHAR MAX)</div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Execution History */}
          {activeTab === 'history' && (
            <div className="space-y-3 font-mono text-xs">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Recent MSSQL Query Execution Log
              </h3>
              {history.length === 0 ? (
                <p className="text-slate-500 text-xs">No query history yet in this session.</p>
              ) : (
                <div className="space-y-2">
                  {history.map((h, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setQueryText(h.sql);
                        handleRunQuery(h.sql);
                      }}
                      className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-colors flex items-center justify-between"
                    >
                      <div className="space-y-1 max-w-[80%] truncate">
                        <p className="text-cyan-300 font-bold truncate">{h.sql}</p>
                        <span className="text-[10px] text-slate-500">{h.timestamp} • {h.rows} row(s)</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        h.status === 'SUCCESS' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {h.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer Status Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <span>Database: <strong className="text-slate-300">Firebase Firestore</strong></span>
            <span>Project ID: <strong className="text-slate-300">freelancing-54747</strong></span>
            <span>Dialect: <strong className="text-cyan-400">Microsoft T-SQL / MSSQL 2022</strong></span>
          </div>
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">F5</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">Ctrl + Enter</kbd> to execute</span>
        </div>

      </div>
    </div>
  );
};
