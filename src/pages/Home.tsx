import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import ShopByAge from '../components/ShopByAge';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';
import { Zap, ShieldCheck, Layers, ArrowRight, Activity, Globe } from 'lucide-react';
import { api } from '../services/api';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.products.getAll().then(products => {
      setFeaturedProducts(products.filter(p => p.isFeatured).slice(0, 4));
    });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Hero />

      {/* Categories Spotlight */}
      <section id="categories" className="py-24 bg-slate-50 border-b border-slate-100">
        <Categories />
      </section>

      {/* Featured Products: Professional Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
             <div className="section-label">Inventory Manifest</div>
             <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase italic">
               Featured <span className="text-primary not-italic">Components</span>
             </h2>
             <p className="text-slate-500 max-w-lg font-medium">
               Our most reliable and high-performance hardware, currently in stock and ready for deployment.
             </p>
          </div>
          <button 
            onClick={() => navigate('/shop')}
            className="flex items-center gap-2 font-bold text-primary hover:gap-4 transition-all pb-2 border-b-2 border-primary/20"
          >
            Browse Full Registry <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.length > 0 ? (
            featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            [...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-slate-50 animate-pulse rounded-xl" />
            ))
          )}
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-32 bg-slate-50 text-slate-900 overflow-hidden relative border-y border-slate-100">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
           <Layers size={400} strokeWidth={1} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="space-y-10">
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-md font-bold uppercase text-[10px] tracking-widest">
                  Infrastructure Architecture
                </div>
                <h2 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase italic text-slate-900">
                  Built for <br />
                  <span className="text-primary not-italic">Enterprise</span> <br />
                  Execution
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                   {[
                     { icon: ShieldCheck, title: 'Secure-Boot', desc: 'Hardware-level authentication and encryption.' },
                     { icon: Zap, title: 'Optimized Latency', desc: 'Low-response rate hardware configurations.' },
                     { icon: Globe, title: 'Global Logistics', desc: 'International distribution and supply chains.' },
                     { icon: Activity, title: 'Uptime Monitor', desc: 'Predictive analytics for component health.' }
                   ].map((feat, i) => (
                     <div key={i} className="space-y-3 p-8 bg-white rounded-2xl border border-slate-200 hover:border-primary/30 transition-all hover:shadow-xl group">
                        <feat.icon className="text-primary group-hover:scale-110 transition-transform" size={40} strokeWidth={1.5} />
                        <h4 className="text-xl font-bold uppercase italic tracking-tighter text-slate-900">{feat.title}</h4>
                        <p className="text-slate-500 text-sm leading-relaxed font-medium">{feat.desc}</p>
                     </div>
                   ))}
                </div>
             </div>
             
             <div className="relative">
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10 border border-slate-200 p-4 bg-white">
                   <img 
                     src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=1200" 
                     className="w-full h-full object-cover transition-all duration-1000 rounded-[2.5rem]" 
                     alt="Data center" 
                   />
                </div>
                <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
                <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]" />
             </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <ShopByAge />
      </section>

      {/* Trust Banner */}
      <section className="py-16 border-y border-slate-100 mb-20 bg-slate-50/50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 hover:opacity-100 transition-all duration-700">
               <h3 className="text-3xl font-black tracking-tighter italic">INTEL_CO</h3>
               <h3 className="text-3xl font-black tracking-tighter italic">AMD_RZN</h3>
               <h3 className="text-3xl font-black tracking-tighter italic">NVIDIA_G</h3>
               <h3 className="text-3xl font-black tracking-tighter italic">ASUS_ROG</h3>
               <h3 className="text-3xl font-black tracking-tighter italic">CORSAIR_V</h3>
            </div>
         </div>
      </section>
    </div>
  );
}
