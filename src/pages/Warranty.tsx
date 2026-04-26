import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileText, Activity, Lock, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Warranty() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ serialNumber: '', purchaseManifestId: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setLoading(true);
    try {
      await api.warranties.create(formData);
      setSuccess(true);
      setFormData({ serialNumber: '', purchaseManifestId: '' });
    } catch (err) {
      console.error(err);
      alert('Registration failed. Please check your manifest ID.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-950 text-slate-100">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <header className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono">
              <ShieldCheck className="w-3 h-3" />
              WARRANTY_REGISTRY_V1.1
            </div>
            <h1 className="text-5xl font-bold tracking-tight">Warranty Registry</h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Extended protection and authentication for your Tern hardware assets.
            </p>
          </header>

          {success ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-12 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-6"
            >
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Registry Transmitted</h2>
                <p className="text-slate-400 font-medium italic">Our engineers will audit your manifest. You will receive an encrypted confirmation shortly.</p>
              </div>
              <button 
                onClick={() => setSuccess(false)}
                className="px-8 py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-400 transition-all uppercase tracking-widest text-[10px]"
              >
                New Registration
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
              <h2 className="text-xl font-bold">Register Your Hardware</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-500 uppercase">Serial Number (S/N)</label>
                  <input 
                    required
                    type="text" 
                    value={formData.serialNumber}
                    onChange={e => setFormData({...formData, serialNumber: e.target.value})}
                    placeholder="e.g. TRN-990-PRO-XXXX"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 placeholder:text-slate-700 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-500 uppercase">Purchase Manifest ID</label>
                  <input 
                    required
                    type="text" 
                    value={formData.purchaseManifestId}
                    onChange={e => setFormData({...formData, purchaseManifestId: e.target.value})}
                    placeholder="Found on your receipt"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 placeholder:text-slate-700 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
              <button 
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50"
              >
                {loading ? 'TRANSMITTING...' : 'AUTHENTICATE & REGISTER'}
              </button>
            </form>
          )}

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-blue-400">
                <Lock className="w-5 h-5" />
                <h3 className="font-bold">Anti-Tamper Protocol</h3>
              </div>
              <p className="text-sm text-slate-500">Registration enables the digital signature for your hardware, protecting you against counterfeit units and ensuring genuine driver access.</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-emerald-400">
                <Activity className="w-5 h-5" />
                <h3 className="font-bold">Priority RMA</h3>
              </div>
              <p className="text-sm text-slate-500">Registered users receive expedited access to our specialized engineering team for troubleshooting and hardware replacements.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
