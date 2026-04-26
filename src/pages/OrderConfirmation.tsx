import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Package, Truck, Download, Home, ShoppingBag, Mail } from 'lucide-react';
import { api } from '../services/api';
import { Order } from '../types';
import { formatPrice } from '../lib/utils';

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      api.orders.getAll().then(orders => {
        const found = orders.find(o => o.id === id);
        setOrder(found || null);
        setLoading(false);
      }).catch(err => {
        console.error(err);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center space-y-6">
        <Package size={64} className="text-slate-200" />
        <h1 className="text-4xl font-black text-slate-900">Order Not Found</h1>
        <p className="text-slate-500">We couldn't find details for this hardware transmission.</p>
        <Link to="/" className="primary-btn px-10 py-4">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100"
        >
          {/* Header */}
          <div className="bg-primary p-12 text-center text-white space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto"
            >
              <CheckCircle2 size={48} />
            </motion.div>
            <h1 className="text-4xl font-black tracking-tight">Order Confirmed!</h1>
            <p className="text-white/80 font-medium">Your hardware manifest is now in our logistics pipeline.</p>
          </div>

          <div className="p-8 md:p-16 space-y-12">
            {/* Invoice Info */}
            <div className="flex flex-col md:flex-row justify-between gap-8 border-b border-slate-100 pb-12">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Manifest Number</p>
                <p className="text-xl font-black text-slate-900">#{order.id.slice(-8).toUpperCase()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deployment Date</p>
                <p className="text-xl font-black text-slate-900">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Phase</p>
                <span className="px-4 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-black uppercase tracking-widest">
                  {order.status}
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Hardware Inventory</h2>
              <div className="space-y-4">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-16 h-16 bg-white rounded-xl overflow-hidden p-2 shadow-sm shrink-0">
                      <img src={item.imageURL} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-black text-slate-900">{item.name}</h3>
                      <p className="text-xs font-bold text-slate-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-black text-slate-900 text-lg">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 flex items-start gap-4">
              <Truck className="text-primary shrink-0 mt-1" size={24} />
              <div className="space-y-1">
                <p className="font-black text-slate-900">Logistics Timeline</p>
                <p className="text-slate-500 font-medium">Your hardware assets will arrive at your destination within <span className="text-primary font-bold">3 to 4 working days</span>. Stay tuned for tracking updates!</p>
              </div>
            </div>

            {/* Total / Summary */}
            <div className="bg-slate-900 text-white p-8 rounded-3xl flex justify-between items-center shadow-xl shadow-slate-900/10">
              <div>
                <p className="text-[10px] font-black uppercase opacity-40 tracking-widest">Total Sourced Value</p>
                <p className="text-4xl font-black italic">{formatPrice(order.totalAmount)}</p>
              </div>
              <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl transition-all font-black text-sm uppercase tracking-widest"
              >
                <Download size={18} />
                <span>Save Invoice</span>
              </button>
            </div>

            {/* Delivery Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Truck size={20} />
                  <h3 className="font-black uppercase tracking-widest text-sm">Deployment Address</h3>
                </div>
                <div className="text-slate-500 font-medium leading-relaxed">
                  <p className="font-black text-slate-900">{order.shippingAddress.fullName}</p>
                  <p>{order.shippingAddress.address}</p>
                  <p>{order.shippingAddress.city}</p>
                  <p className="mt-2 text-slate-300 italic text-sm">Logistics Contact: {order.shippingAddress.phone}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-500">
                  <Mail size={20} />
                  <h3 className="font-black uppercase tracking-widest text-sm">Status Notifications</h3>
                </div>
                <p className="text-slate-500 font-medium leading-relaxed">
                  We've transmitted a detailed confirmation to <span className="text-slate-900 font-black">{order.shippingAddress.email}</span>. Check your inbox for deployment updates!
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-12 flex flex-col md:flex-row gap-6">
              <Link to="/" className="flex-grow bg-slate-100 text-slate-900 h-16 flex items-center justify-center gap-3 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-slate-200 transition-all">
                <Home size={20} />
                <span>Dashboard</span>
              </Link>
              <Link to="/shop" className="flex-grow primary-btn h-16 flex items-center justify-center gap-3">
                <ShoppingBag size={20} />
                <span>Source More</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
