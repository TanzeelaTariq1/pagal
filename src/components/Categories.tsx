import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { Cpu, Monitor, CircuitBoard, HardDrive, MousePointer, Network, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Categories() {
  const navigate = useNavigate();

  const getIcon = (iconName: string) => {
    const iconMap: Record<string, any> = {
      'cpu': Cpu,
      'monitor': Monitor,
      'circuit-board': CircuitBoard,
      'hard-drive': HardDrive,
      'mouse-pointer': MousePointer,
      'network': Network,
    };
    return iconMap[iconName] || Cpu;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="space-y-4">
          <div className="section-label">Registry Structure</div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase italic">
            Shop by <span className="text-primary not-italic">Category</span>
          </h2>
          <p className="text-slate-500 max-w-lg font-medium leading-relaxed italic border-l-2 border-slate-100 pl-6">
            Explore our curated departments of professional hardware and enterprise engineering solutions.
          </p>
        </div>
        <div className="hidden md:flex gap-4">
           <div className="w-12 h-1 bg-primary rounded-full" />
           <div className="w-4 h-1 bg-slate-200 rounded-full" />
           <div className="w-4 h-1 bg-slate-200 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CATEGORIES.map((cat, index) => {
          const IconComponent = getIcon(cat.icon);
          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/shop?category=${encodeURIComponent(cat.name)}`)}
              className="group cursor-pointer bg-white p-10 rounded-2xl border border-slate-100 hover:border-primary/20 transition-all hover:shadow-2xl hover:shadow-slate-200/50 flex flex-col gap-8 relative overflow-hidden"
            >
              {/* Background Accent */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-slate-50 rounded-full group-hover:bg-primary/5 transition-colors" />
              
              <div className="w-20 h-20 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-2xl group-hover:bg-primary transition-all duration-500 relative z-10">
                <IconComponent size={40} />
              </div>
              
              <div className="space-y-4 relative z-10">
                <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-2">
                  Browse our full inventory of industrial-grade {cat.name.toLowerCase()} units and components.
                </p>
              </div>

              <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-primary group-hover:gap-5 transition-all pt-4 mt-auto border-t border-slate-50">
                <span>Access Department</span>
                <ArrowRight size={14} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
