import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Cpu, ShieldCheck, Mail, Lock, User, Terminal } from 'lucide-react';

export default function Login() {
  const { login, register, user } = useAuth();
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    displayName: ''
  });

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  if (user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (isRegistering) {
        await register(formData);
      } else {
        await login({ email: formData.email, password: formData.password });
      }
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-200 p-8 md:p-16 text-center space-y-8 relative"
      >
        <div className="space-y-6 relative z-10">
           <motion.div
             animate={{ rotate: isRegistering ? 180 : 0 }}
             className="w-20 h-20 bg-primary/5 text-primary rounded-3xl flex items-center justify-center mx-auto shadow-inner border border-primary/10"
           >
              <Cpu size={40} />
           </motion.div>
           
           <div className="space-y-2">
             <h1 className="text-4xl font-black text-slate-900 leading-tight">
               {isRegistering ? 'Join' : 'Enter'} <span className="text-primary italic">TernTech</span>
             </h1>
             <p className="text-slate-500 text-lg font-medium tracking-tight">Your professional hardware hub awaits.</p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-2xl text-sm font-bold border border-red-100">
              {error}
            </div>
          )}

          {isRegistering && (
            <div className="relative">
              <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full bg-slate-50 border-2 border-transparent focus:border-primary outline-none px-14 py-4 rounded-2xl font-bold transition-all text-slate-900"
                value={formData.displayName}
                onChange={(e) => setFormData({...formData, displayName: e.target.value})}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full bg-slate-50 border-2 border-transparent focus:border-primary outline-none px-14 py-4 rounded-2xl font-bold transition-all text-slate-900"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="password"
              placeholder="Security Password"
              required
              className="w-full bg-slate-50 border-2 border-transparent focus:border-primary outline-none px-14 py-4 rounded-2xl font-bold transition-all text-slate-900"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="w-full bg-primary text-white py-4 rounded-2xl font-black text-xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 disabled:opacity-50"
          >
            {loading ? 'Processing...' : isRegistering ? 'Register' : 'Login'}
          </motion.button>
        </form>

        <div className="relative z-10 pt-4">
          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-slate-500 font-bold hover:text-primary transition-colors"
          >
            {isRegistering ? 'Already have an account? Login' : "Don't have an account? Register"}
          </button>
        </div>

        <div className="flex justify-center gap-10 text-slate-200 relative z-10 pt-8 opacity-50">
           <Cpu size={24} />
           <ShieldCheck size={24} />
           <Terminal size={24} />
        </div>
      </motion.div>
    </div>
  );
}
