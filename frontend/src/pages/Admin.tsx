import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { ArrowLeft, Bot, Shield, Users, Layers, TrendingUp, Cpu, Server } from 'lucide-react';

interface UsageLog {
  id: string;
  endpoint: string;
  tokensUsed: number;
  timestamp: string;
  user: {
    name: string;
    email: string;
  }
}

interface UserSummary {
  id: string;
  email: string;
  name: string;
  role: string;
  isVerified: boolean;
  createdAt: string;
}

export default function Admin() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [analRes, userRes] = await Promise.all([
        api.get('/admin/analytics'),
        api.get('/admin/users'),
      ]);
      setAnalytics(analRes.data);
      setUsers(userRes.data);
    } catch (err) {
      console.error('Failed to load metrics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080b11] flex flex-col items-center justify-center space-y-4">
        <Server className="w-8 h-8 text-indigo-400 animate-pulse" />
        <span className="text-xs text-slate-500 font-mono">Aggregating telemetry...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080b11] text-slate-100 p-8 flex flex-col justify-between">
      
      <div className="max-w-7xl w-full mx-auto space-y-8">
        
        {/* Header bar */}
        <header className="flex items-center justify-between border-b border-white/5 pb-6">
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="p-2 rounded-lg glass-panel hover:bg-white/5 text-slate-400 hover:text-white border-white/5">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                <h1 className="text-xl font-bold tracking-tight text-white">System Controller</h1>
              </div>
              <p className="text-xs text-slate-500 font-medium">Real-time usage telemetry & API parameters control</p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
            <Cpu className="w-4 h-4" />
            <span>Node Health: Stable</span>
          </div>
        </header>

        {/* METRICS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-3">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Registrations</span>
              <Users className="w-4.5 h-4.5" />
            </div>
            <div className="text-3xl font-extrabold text-white">{analytics?.totalUsers}</div>
            <div className="text-[10px] text-emerald-400 font-semibold">+100% since deployment</div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-3">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Dialog Sessions</span>
              <Layers className="w-4.5 h-4.5" />
            </div>
            <div className="text-3xl font-extrabold text-white">{analytics?.totalConversations}</div>
            <div className="text-[10px] text-slate-500 font-semibold">Active stateless rooms</div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-3">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Messages</span>
              <Bot className="w-4.5 h-4.5" />
            </div>
            <div className="text-3xl font-extrabold text-white">{analytics?.totalMessages}</div>
            <div className="text-[10px] text-slate-500 font-semibold">Processed instructions</div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-3">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Tokens Charged</span>
              <TrendingUp className="w-4.5 h-4.5" />
            </div>
            <div className="text-3xl font-extrabold text-white">{analytics?.totalTokens}</div>
            <div className="text-[10px] text-slate-500 font-semibold">Calculated API consumption</div>
          </div>
        </div>

        {/* DETAILS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* USERS REGISTRY TABLE */}
          <div className="lg:col-span-1 glass-panel p-6 rounded-3xl border-white/5 space-y-4">
            <h3 className="text-sm font-bold tracking-tight text-white uppercase tracking-wider">Registered Accounts</h3>
            <div className="space-y-3 overflow-y-auto max-h-96 pr-1">
              {users.map(u => (
                <div key={u.id} className="p-3 bg-slate-900/60 rounded-xl border border-white/5 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <div className="font-bold text-slate-200 truncate">{u.name || 'Anonymous'}</div>
                    <div className="text-[10px] text-slate-500 truncate">{u.email}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${u.role === 'ADMIN' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-800 text-slate-400'}`}>
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* TELEMETRY STREAM LOGS */}
          <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border-white/5 space-y-4">
            <h3 className="text-sm font-bold tracking-tight text-white uppercase tracking-wider">Live API Telemetry (Server-Sent-Events & JWT Billing logs)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500">
                    <th className="pb-3 font-semibold">User</th>
                    <th className="pb-3 font-semibold">Method / Endpoint</th>
                    <th className="pb-3 font-semibold">Tokens Billed</th>
                    <th className="pb-3 font-semibold text-right">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {analytics?.recentUsages?.map((usage: UsageLog) => (
                    <tr key={usage.id} className="text-slate-300">
                      <td className="py-3.5 pr-2 font-medium truncate max-w-[120px]">{usage.user?.name || 'Local'}</td>
                      <td className="py-3.5 pr-2 font-mono text-[10px] text-indigo-400">{usage.endpoint}</td>
                      <td className="py-3.5 pr-2 font-semibold text-slate-200">{usage.tokensUsed} tokens</td>
                      <td className="py-3.5 text-right text-[10px] text-slate-500">{new Date(usage.timestamp).toLocaleString()}</td>
                    </tr>
                  ))}
                  {(!analytics?.recentUsages || analytics.recentUsages.length === 0) && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-600 font-medium">No API calls logged yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

      <footer className="w-full max-w-7xl mx-auto text-center text-[10px] text-slate-600 pt-12">
        Antigravity platform telemetry engine. System operations secured under role restrictions.
      </footer>
    </div>
  );
}
