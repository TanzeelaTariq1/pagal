import React from 'react';
import { useCart } from '../hooks/useCart';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Cpu } from 'lucide-react';
import { formatPrice } from '../lib/utils';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-8 bg-white">
        <motion.div
           animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
           transition={{ repeat: Infinity, duration: 4 }}
           className="w-40 h-40 bg-primary/5 rounded-3xl flex items-center justify-center text-primary"
        >
          <ShoppingBag size={80} strokeWidth={1.5} />
        </motion.div>
        <div className="text-center space-y-3">
          <h2 className="text-4xl font-black text-slate-900">Your hardware cart is empty!</h2>
          <p className="text-slate-400 max-w-xs mx-auto font-medium italic">Your architecture is waiting to be built. Start your journey today!</p>
        </div>
        <Link
          to="/shop"
          className="primary-btn flex items-center gap-3"
        >
          <Cpu size={20} />
          <span>Browse Components</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-6xl font-black text-slate-900 mb-16 tracking-tight">
          Hardware Cart <span className="text-slate-200 text-xl font-black ml-4 tracking-[0.2em] uppercase">({totalItems} components)</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="p-8 flex items-center gap-8 group bg-white shadow-xl hover:shadow-2xl transition-all rounded-3xl border border-slate-100"
                >
                   <div className="w-40 h-40 bg-slate-50 rounded-[2.5rem] flex-shrink-0 p-6 group-hover:bg-primary/5 transition-colors">
                    <img src={item.imageURL} alt={item.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  
                  <div className="flex-grow space-y-2">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors leading-tight">{item.name}</h3>
                    </Link>
                    <p className="text-xl font-black text-primary tracking-tight">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest pt-3">
                       <span className="bg-blue-50 text-primary px-3 py-1 rounded-full">{item.category}</span>
                       <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{item.ageGroup}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-8">
                    <div className="flex items-center bg-slate-50 rounded-full p-2 shadow-inner border border-slate-100">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-900 transition-all shadow-sm"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center font-black text-lg text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-900 transition-all shadow-sm"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors p-2"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl sticky top-32 space-y-10 border border-slate-100">
               <h3 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Summary</h3>
               
               <div className="space-y-6">
                  <div className="flex justify-between text-slate-400 font-bold uppercase tracking-widest text-xs">
                    <span>Subtotal</span>
                    <span className="text-slate-900 font-black text-lg">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400 font-bold uppercase tracking-widest text-xs">
                    <span>Shipping</span>
                    <span className="text-emerald-500 font-black">FREE EXCISE</span>
                  </div>
                  <div className="h-0.5 bg-slate-100 my-6" />
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xl font-bold text-slate-400 uppercase tracking-widest">Total</span>
                    <span className="text-4xl font-black text-primary tracking-tighter">{formatPrice(totalPrice)}</span>
                  </div>
               </div>

               <button
                 onClick={() => navigate('/checkout')}
                 className="w-full primary-btn h-20 text-xl flex items-center justify-center gap-4 shadow-xl"
               >
                 <span>Authorize Deployment</span>
                 <ArrowRight size={24} />
               </button>
               
               <div className="flex flex-col items-center gap-4 pt-6 opacity-40">
                  <div className="h-px w-full bg-slate-200" />
                  <span className="text-[10px] font-black text-slate-500 tracking-[0.3em] uppercase">Enterprise Sourced Hardware</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
