import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, AGE_GROUPS } from '../constants';
import { motion } from 'motion/react';
import { Search, RotateCcw, Rocket, ChevronRight, ArrowRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Shop() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categoryParam = searchParams.get('category');
  const ageParam = searchParams.get('age');
  
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [selectedAge, setSelectedAge] = useState<string | null>(ageParam);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string>('featured');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    const age = params.get('age');

    if (cat) setSelectedCategory(cat);
    if (age) setSelectedAge(age);
  }, [location.search]);

  useEffect(() => {
    setLoading(true);
    api.products.getAll()
      .then(fetched => {
        setDbProducts(fetched);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const allProducts = useMemo(() => {
    let filtered = [...dbProducts];
    if (selectedCategory) filtered = filtered.filter(p => p.category === selectedCategory);
    if (selectedAge) filtered = filtered.filter(p => p.ageGroup === selectedAge);
    if (searchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    }
    
    return filtered;
  }, [dbProducts, selectedCategory, selectedAge, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory(null);
    setSelectedAge(null);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      {/* Header Banner */}
      <div className="bg-white py-24 text-slate-900 border-b border-slate-100 relative overflow-hidden mt-20">
         <div className="absolute inset-0 opacity-5">
            <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Banner" />
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h1 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter">Hardware Manifest</h1>
            <p className="text-slate-500 mt-4 font-mono text-sm tracking-[0.3em] uppercase max-w-xl leading-relaxed">
               // SYSTEM_REGISTRY_ACCESS: GRANTED <br/> 
               Authorized access to industrial grade components and enterprise solutions.
            </p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-80 flex-shrink-0 space-y-12">
             <div className="space-y-8">
                {/* Search Container */}
                <div className="relative group">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                   <input 
                     type="text"
                     placeholder="Search Registry..."
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl focus:border-primary outline-none text-sm font-medium transition-all shadow-sm"
                   />
                </div>

                <div className="space-y-6">
                   <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="font-bold text-slate-900 uppercase tracking-widest text-xs">Categories</h3>
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                   </div>
                   <div className="space-y-1">
                      {CATEGORIES.map(cat => (
                        <button
                          key={cat.name}
                          onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
                          className={cn(
                            "sidebar-link w-full text-left font-bold transition-all p-3",
                            selectedCategory === cat.name ? "text-primary bg-primary/5 shadow-inner" : "text-slate-500"
                          )}
                        >
                          <span className="truncate">{cat.name}</span>
                          <ChevronRight size={16} className={cn("transition-transform ml-2", selectedCategory === cat.name ? "rotate-90" : "opacity-30")} />
                        </button>
                      ))}
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="font-bold text-slate-900 uppercase tracking-widest text-xs">Performance Tiers</h3>
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                   </div>
                   <div className="space-y-1">
                      {AGE_GROUPS.map(age => (
                        <button
                          key={age}
                          onClick={() => setSelectedAge(selectedAge === age ? null : age)}
                          className={cn(
                            "sidebar-link w-full text-left font-bold transition-all p-3",
                            selectedAge === age ? "text-primary bg-primary/5 shadow-inner" : "text-slate-500"
                          )}
                        >
                          <span className="truncate">{age}</span>
                          <div className={cn("w-2 h-2 rounded-full ml-auto", selectedAge === age ? "bg-primary animate-pulse shadow-[0_0_8px_rgba(37,99,235,0.5)]" : "bg-slate-200")} />
                        </button>
                      ))}
                   </div>
                </div>

                <button 
                  onClick={resetFilters}
                  className="w-full flex items-center justify-center gap-3 py-4 border border-slate-200 rounded-xl text-xs font-black text-slate-400 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all uppercase tracking-widest shadow-sm"
                >
                   <RotateCcw size={16} /> Reset Registry Parameters
                </button>
             </div>

             <div className="bg-slate-900 p-8 rounded-3xl text-white space-y-6 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Rocket size={80} />
                </div>
                <h4 className="font-black text-xl italic uppercase tracking-tighter border-l-4 border-primary pl-4">Custom Configuration?</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">Our system architects can engineer a specific manifest tailored to your enterprise requirements.</p>
                <button className="text-xs font-black text-primary uppercase tracking-[0.2em] hover:tracking-[0.3em] transition-all">Consult Engineer <ArrowRight size={12} className="inline ml-1" /></button>
             </div>
          </aside>

          {/* Main Content Grid Area */}
          <main className="flex-grow">
            <div className="flex justify-between items-end mb-12 pb-6 border-b border-slate-100">
               <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em]">Manifest Registry</p>
                  <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight italic uppercase">{selectedCategory || 'Authorized Units'}</h2>
               </div>
               <div className="text-right flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2 mb-1">
                     <select 
                       value={sortBy}
                       onChange={(e) => setSortBy(e.target.value)}
                       className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-widest outline-none focus:border-primary transition-all cursor-pointer shadow-sm"
                     >
                       <option value="featured">Featured Units</option>
                       <option value="price-low">Price: Low to High</option>
                       <option value="price-high">Price: High to Low</option>
                     </select>
                  </div>
                  <p className="text-4xl font-black text-slate-900 italic tracking-tighter mb-1 leading-none">{allProducts.length}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Detected Units in Registry</p>
               </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-[4/5] bg-white rounded-2xl animate-pulse border border-slate-100 shadow-sm" />
                ))}
              </div>
            ) : allProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {allProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-48 bg-white rounded-[3rem] border-2 border-dashed border-slate-100 shadow-inner">
                 <Rocket size={80} className="mx-auto text-slate-100 mb-8" />
                 <h3 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Null Search Results</h3>
                 <p className="text-slate-400 mt-3 font-medium max-w-xs mx-auto text-lg leading-relaxed italic">The registry could not locate any active artifacts matching your current parameters.</p>
                 <button onClick={resetFilters} className="mt-10 primary-btn px-12 py-4 uppercase tracking-widest text-xs">Reset All Signals</button>
              </div>
            )}
          </main>
          
        </div>
      </div>
    </div>
  );
}
