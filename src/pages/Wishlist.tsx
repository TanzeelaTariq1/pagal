import React from 'react';
import { useWishlist } from '../hooks/useWishlist';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-slate-50 py-32 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-6 mb-20">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-primary shadow-xl ring-8 ring-primary/5"
          >
            <Heart size={48} fill="currentColor" />
          </motion.div>
          <div className="space-y-2">
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">Saved <span className="text-primary italic">Components</span></h1>
            <p className="text-slate-400 font-medium italic">Your curated list of high-performance hardware.</p>
          </div>
        </div>

        {wishlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[3rem] p-20 text-center shadow-2xl border border-slate-100 max-w-2xl mx-auto"
          >
            <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-slate-100">
               <ShoppingBag size={64} className="text-slate-200" />
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Your watchlist is empty!</h3>
            <p className="text-slate-500 font-medium mb-12 leading-relaxed">
              It seems you haven't saved any hardware components yet. <br/>
              Let's explore the catalog to find your next upgrade!
            </p>
            <Link to="/shop" className="primary-btn inline-flex items-center gap-4 px-12">
               <span>Discover Hardware</span>
               <ArrowRight size={24} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <AnimatePresence>
              {wishlist.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
