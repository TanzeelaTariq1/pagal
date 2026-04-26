import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[600px] md:h-[750px] flex items-center overflow-hidden bg-white mt-20">
      {/* Background Image / Overlay */}
      <div className="absolute inset-x-0 inset-y-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover"
          alt="Hardware workshop"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-slate-900 flex flex-col md:flex-row items-center justify-between">
        <div className="max-w-2xl space-y-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full font-bold uppercase text-[10px] tracking-widest">
              Industrial Hardware Distribution
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase italic">
              Performance <br />
              <span className="text-primary tracking-tight not-italic">Refined.</span>
            </h1>
            <p className="mt-6 text-xl text-slate-600 max-w-lg leading-relaxed font-medium">
              Equipping the next generation of builders with industrial-strength components, 
              enterprise networking solutions, and professional computing hardware.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-5 pt-4"
          >
            <button 
              onClick={() => navigate('/shop')}
              className="primary-btn flex items-center gap-4 px-10 py-5 text-lg group"
            >
              Explore Components 
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => navigate('/about')}
              className="secondary-btn bg-slate-100 hover:bg-slate-200 border-slate-200 px-10 py-5 text-lg"
            >
              Our Heritage
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-12 pt-16 border-t border-slate-100"
          >
            {[
              { icon: ShieldCheck, val: 'Enterprise', label: 'Security Grade' },
              { icon: Zap, val: '24/7', label: 'Support Tech' },
              { icon: Globe, val: 'Global', label: 'Distribution' }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center gap-3 text-primary">
                   <div className="p-2 bg-primary/5 rounded-lg border border-primary/10">
                     <stat.icon size={24} />
                   </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.val}</p>
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
           animate={{ opacity: 1, scale: 1, rotate: 0 }}
           transition={{ duration: 0.8, type: 'spring' }}
           className="hidden md:block relative group h-full"
        >
           <motion.div 
             animate={{ 
               y: [0, -20, 0],
               rotateY: [0, 10, 0]
             }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
             className="relative z-20"
           >
             <div className="w-[450px] aspect-square bg-slate-50 rounded-[4rem] border border-slate-200 shadow-3xl flex items-center justify-center p-12 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent" />
                <img 
                   src="https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800" 
                   className="w-full h-full object-contain filter drop-shadow-2xl"
                   alt="Featured GPU"
                />
             </div>
             
             {/* Dynamic Badge */}
             <motion.div 
               animate={{ scale: [1, 1.1, 1] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="absolute -top-6 -right-6 bg-primary text-white p-6 rounded-full shadow-2xl border-4 border-white z-30"
             >
                <Zap size={32} />
             </motion.div>
           </motion.div>
           
           <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
        </motion.div>
      </div>
      
      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-12 right-12 hidden lg:flex flex-col gap-4">
         <div className="w-1.5 h-16 bg-slate-200 rounded-full overflow-hidden">
            <motion.div 
              initial={{ y: "-100%" }}
              animate={{ y: "100%" }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-full h-1/2 bg-primary" 
            />
         </div>
         <p className="text-[10px] font-mono text-slate-300 [writing-mode:vertical-lr] uppercase tracking-widest">Scroll Manifest</p>
      </div>
    </section>
  );
}
