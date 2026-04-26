import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, User, ArrowRight, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { isAdmin, login } = useAuth();

  useEffect(() => {
    if (isAdmin) {
      navigate('/admin');
    }
  }, [isAdmin, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const userData = await login({ email: username, password });
      
      if (userData.role !== 'admin') {
        setError('Unauthorized access. Only hardware admins allowed.');
        setLoading(false);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Authentication failed. Please verify credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 pt-32 pb-40">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] overflow-hidden border border-slate-200"
      >
        <div className="p-10 bg-primary/5 text-center space-y-4 border-b border-slate-100">
          <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto border border-primary/20 shadow-xl">
            <ShieldCheck size={40} className="text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Systems Access</h1>
            <p className="text-slate-500 font-medium text-sm">Authorized personnel only — Tern Tech OS v4.0</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="p-10 space-y-8">
          {error && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold tracking-wide text-center border border-red-100"
            >
              <X size={16} className="inline mr-2" />
              {error}
            </motion.div>
          )}

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Terminal Username</label>
              <div className="relative">
                <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-14 pr-8 py-4 bg-slate-50 rounded-xl font-medium text-slate-900 outline-none border border-slate-200 focus:border-primary focus:bg-white transition-all"
                  placeholder="admin@tern.tech"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Security Key</label>
              <div className="relative">
                <Lock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-8 py-4 bg-slate-50 rounded-xl font-medium text-slate-900 outline-none border border-slate-200 focus:border-primary focus:bg-white transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full primary-btn py-5 text-lg flex items-center justify-center gap-4 group"
          >
            {loading ? (
              <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Initialize Session</span>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="p-6 bg-slate-50 text-center border-t border-slate-100">
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
            Identity verification protocol secure (AES-256)
          </p>
        </div>
      </motion.div>
    </div>
  );
}
