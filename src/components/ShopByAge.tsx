import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Layers, Target, Rocket, Shield } from 'lucide-react';
import { AGE_GROUPS } from '../constants';
import { cn } from '../lib/utils';

export default function ShopByAge() {
  const navigate = useNavigate();

  const cards = [
    { group: 'Essential', icon: Rocket, color: 'bg-emerald-500', desc: 'Optimized for personal workstations and small-scale operations.' },
    { group: 'Professional', icon: Layers, color: 'bg-primary', desc: 'Balanced performance for high-load technical workflows.' },
    { group: 'Enterprise', icon: Shield, color: 'bg-slate-900', desc: 'Industrial grade hardware for mission-critical infrastructure.' },
    { group: 'Extreme', icon: Target, color: 'bg-orange-500', desc: 'Maximum throughput and extreme performance for high-end systems.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="space-y-4">
          <div className="section-label">Performance Tiers</div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase italic">
            Shop by <span className="text-primary not-italic">Infrastructure Tier</span>
          </h2>
          <p className="text-slate-500 max-w-lg font-medium leading-relaxed border-l-2 border-slate-100 pl-6">
            Segmented hardware catalogs based on performance requirements and deployment scale.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={card.group}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onClick={() => navigate(`/shop?age=${encodeURIComponent(card.group)}`)}
            className="group cursor-pointer bg-white rounded-[2rem] p-4 pb-10 border border-slate-100 hover:border-primary/20 transition-all hover:shadow-2xl flex flex-col items-center text-center"
          >
            {/* Tier Icon Backdrop */}
            <div className="w-full aspect-[4/3] rounded-[1.5rem] bg-slate-50 mb-8 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-900 transition-colors duration-500">
               <card.icon className={cn("transition-all duration-500 group-hover:scale-125 group-hover:text-primary", card.group === 'Enterprise' ? 'text-slate-900' : 'text-slate-400')} size={64} strokeWidth={1} />
               <div className="absolute top-4 left-4">
                  <div className={cn("w-1.5 h-1.5 rounded-full", card.color)} />
               </div>
            </div>

            <div className="px-4 space-y-4">
               <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter group-hover:text-primary transition-colors">
                 {card.group}
               </h3>
               <p className="text-slate-400 text-xs font-medium leading-relaxed">
                 {card.desc}
               </p>
               <div className="pt-4 flex justify-center">
                  <div className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                     <ArrowRight size={18} />
                  </div>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
