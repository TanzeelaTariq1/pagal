import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Order } from '../types';
import { useAuth } from '../hooks/useAuth';
import { Package, Truck, CheckCircle2, Clock, MapPin, XCircle, ShoppingBag } from 'lucide-react';
import { formatPrice, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, Link } from 'react-router-dom';

export default function Orders() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const showSuccess = new URLSearchParams(location.search).get('success') === 'true';

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    api.orders.getByUser(user.id)
      .then(fetched => {
        setOrders(fetched);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user]);

  if (authLoading) return null;
  if (!user) return (
    <div className="h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
       <div className="w-24 h-24 bg-primary/5 rounded-[2.5rem] flex items-center justify-center mb-8 text-primary border border-primary/10">
          <ShoppingBag size={48} />
       </div>
       <h2 className="text-3xl font-black mb-8 text-slate-900">Login to see your deployments</h2>
       <Link to="/login" className="primary-btn px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm transition-all shadow-xl shadow-primary/10">Login Now</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-20 pb-40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-emerald-50 border border-emerald-100 p-10 rounded-[3rem] mb-16 flex flex-col items-center text-center space-y-6 shadow-xl shadow-emerald-500/5"
            >
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
                 <CheckCircle2 size={40} />
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-900">Deployment Authorized!</h2>
                <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed italic">Your hardware manifest is being prepared for logistics. We'll notify you once the transit begins!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between items-end mb-16 px-4">
          <div className="space-y-2">
            <h1 className="text-6xl font-black text-slate-900 leading-tight">My <span className="text-primary">Deployments</span></h1>
            <p className="text-slate-400 font-medium text-lg italic">Track your hardware logistics across the network.</p>
          </div>
          <div className="text-right bg-white px-8 py-4 rounded-[2rem] shadow-xl shadow-slate-900/5 border border-slate-100">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Active Manifests</span>
             <p className="text-3xl font-black text-slate-900">{orders.length}</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-8">
            {[1, 2].map(i => <div key={i} className="h-64 bg-white rounded-[3rem] animate-pulse shadow-sm border border-slate-100" />)}
          </div>
        ) : orders.length > 0 ? (
          <div className="space-y-8">
            {orders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[3rem] shadow-xl border border-slate-100 overflow-hidden group hover:border-primary/20 transition-all"
              >
                <div className="p-10 border-b border-slate-100 flex flex-col md:flex-row justify-between gap-8 md:items-center bg-white">
                   <div className="flex items-center gap-6">
                      <div className={cn(
                        "w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-sm",
                         order.status === 'pending' ? "bg-amber-50 text-amber-600" :
                         order.status === 'paid' ? "bg-blue-50 text-primary" :
                         order.status === 'shipped' ? "bg-indigo-50 text-indigo-600" :
                         order.status === 'delivered' ? "bg-emerald-50 text-emerald-600" :
                         "bg-slate-50 text-slate-400"
                      )}>
                        {order.status === 'pending' && <Clock size={32} />}
                        {order.status === 'paid' && <CheckCircle2 size={32} />}
                        {order.status === 'shipped' && <Truck size={32} />}
                        {order.status === 'delivered' && <Package size={32} />}
                        {order.status === 'cancelled' && <XCircle size={32} />}
                      </div>
                      <div className="space-y-1">
                         <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Manifest ID</p>
                         <h4 className="font-black text-slate-900 text-lg uppercase">#{order.id.slice(-8)}</h4>
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-10">
                      <div className="text-right space-y-1">
                         <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Total</p>
                         <p className="text-2xl font-black text-slate-900">{formatPrice(order.totalAmount)}</p>
                      </div>
                      <div className={cn(
                        "px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.15em] shadow-sm",
                         order.status === 'pending' ? "bg-amber-50 text-amber-600" :
                         order.status === 'paid' ? "bg-blue-50 text-primary" :
                         order.status === 'shipped' ? "bg-slate-900 text-white" :
                         order.status === 'delivered' ? "bg-emerald-500 text-white" :
                         "bg-slate-100 text-slate-500"
                      )}>
                        {order.status}
                      </div>
                   </div>
                </div>

                <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-16 bg-slate-50/50 group-hover:bg-primary/[0.02] transition-colors">
                   <div className="space-y-6">
                      <div className="flex items-start gap-5">
                         <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-300 shrink-0 border border-slate-100">
                            <MapPin size={22} />
                         </div>
                         <div className="space-y-2">
                            <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Deployment Destination</p>
                            <div>
                               <p className="font-black text-slate-900 text-lg">{order.shippingAddress.fullName}</p>
                               <p className="text-slate-500 font-medium leading-relaxed mt-1 italic">{order.shippingAddress.address}, {order.shippingAddress.city}</p>
                            </div>
                         </div>
                      </div>
                   </div>
                   
                   <div className="space-y-4">
                      <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4">Hardware Inventory</p>
                      <div className="space-y-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between items-center text-sm">
                             <span className="text-slate-600 font-medium italic">{item.name} <span className="text-slate-300 ml-2">x{item.quantity}</span></span>
                             <span className="font-black text-slate-900">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 space-y-10 bg-white rounded-[3rem] shadow-xl border border-slate-100">
             <div className="w-32 h-32 bg-slate-50 text-slate-200 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-inner border border-slate-100">
                <ShoppingBag size={56} />
             </div>
             <div className="space-y-3">
                <h3 className="text-4xl font-black text-slate-900">No active manifests</h3>
                <p className="text-slate-400 font-medium text-lg italic">Your hardware infrastructure begins with your first authorization.</p>
             </div>
             <Link to="/shop" className="primary-btn px-14 py-6 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl shadow-primary/10 inline-block">
               Initialize Hardware Hunt
             </Link>
          </div>
        )}
      </div>
    </div>
  );
}
