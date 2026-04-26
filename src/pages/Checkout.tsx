import React, { useState, useEffect } from 'react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Truck, CreditCard, ChevronRight, CheckCircle2, ShieldCheck, MapPin, Phone, User as UserIcon } from 'lucide-react';
import { formatPrice, cn } from '../lib/utils';
import { api } from '../services/api';

const STEPS = ['Shipping', 'Payment', 'Review'];

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    fullName: profile?.displayName || '',
    username: '',
    email: profile?.email || '',
    address: '',
    city: '',
    phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery'>('Cash on Delivery');
  const [orderMessage, setOrderMessage] = useState('');
  const [shippingSettings, setShippingSettings] = useState({ freeShippingThreshold: 5000, shippingFee: 250 });

  useEffect(() => {
    // Fetch of admin settings from API
    api.settings.get('shipping').then(data => {
      if (data) setShippingSettings(data);
    });
  }, []);

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const shippingFee = totalPrice >= shippingSettings.freeShippingThreshold ? 0 : shippingSettings.shippingFee;
  const finalTotal = totalPrice + shippingFee;

  const [showPaymentGateway, setShowPaymentGateway] = useState(false);

  const handlePlaceOrder = async () => {
    if (!user) return;
    processOrder();
  };

  const processOrder = async () => {
    setLoading(true);
    try {
      const orderData = {
        userId: user.id,
        items: items.map(item => ({
          productId: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          imageURL: item.imageURL
        })),
        totalAmount: finalTotal,
        status: 'pending',
        shippingAddress: {
          fullName: shippingInfo.fullName,
          address: shippingInfo.address,
          city: shippingInfo.city,
          phone: shippingInfo.phone,
          email: shippingInfo.email
        },
        paymentMethod: 'cod',
        message: orderMessage,
      };

      const order = await api.orders.create(orderData);
      clearCart();
      
      navigate(`/order-confirmation/${order.id}`);
    } catch (error) {
       console.error(error);
       alert("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
      setShowPaymentGateway(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-32 font-sans">
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-3xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[3rem] p-12 max-w-md w-full shadow-3xl text-center space-y-8"
            >
              <div className="relative mx-auto w-32 h-32">
                <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-primary animate-spin" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Finalizing...</h3>
                <p className="text-slate-500 font-medium italic">Your hardware manifest is being transmitted to the central hub.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Step Indicator */}
        <div className="flex justify-center items-center mb-20 relative">
          <div className="absolute h-1 bg-white w-full max-w-md -z-10 rounded-full border border-slate-100" />
          <div className="flex justify-between w-full max-w-md">
            {STEPS.map((step, i) => (
              <div key={step} className="flex flex-col items-center gap-3">
                <div className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center font-bold transition-all shadow-lg",
                  currentStep >= i ? "bg-primary text-white scale-110" : "bg-white text-slate-300 border border-slate-100"
                )}>
                  {currentStep > i ? <CheckCircle2 size={24} /> : i + 1}
                </div>
                <span className={cn(
                  "text-xs font-bold uppercase tracking-widest",
                  currentStep >= i ? "text-primary" : "text-slate-300"
                )}>
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {/* Form Content */}
          <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden">
             
            <AnimatePresence mode="wait">
              {currentStep === 0 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-10 relative z-10"
                >
                  <div className="flex flex-col items-center text-center space-y-4 mb-12">
                    <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center shadow-inner">
                       <Truck size={32} />
                    </div>
                    <div>
                      <h2 className="text-4xl font-black text-slate-900 tracking-tight">Deployment Logistics</h2>
                      <p className="text-slate-500 font-medium italic">Tell us where the hardware should land!</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Full Consignee Name</label>
                      <div className="relative">
                         <UserIcon size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                         <input
                           type="text"
                           value={shippingInfo.fullName}
                           onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                           className="w-full pl-14 pr-8 py-5 bg-slate-50 rounded-[2rem] border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-bold text-slate-900"
                           placeholder="Primary Contact"
                         />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Logistics Identifier</label>
                      <input
                        type="text"
                        value={shippingInfo.username}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, username: e.target.value })}
                        className="w-full px-8 py-5 bg-slate-50 rounded-[2rem] border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-bold text-slate-900"
                        placeholder="Company/Username"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Transmission Email</label>
                      <input
                        type="email"
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                        className="w-full px-8 py-5 bg-slate-50 rounded-[2rem] border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-bold text-slate-900"
                        placeholder="logistics@terntech.com"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Active Contact Node</label>
                      <div className="relative">
                         <Phone size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                         <input
                           type="text"
                           value={shippingInfo.phone}
                           onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                           className="w-full pl-14 pr-8 py-5 bg-slate-50 rounded-[2rem] border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-bold text-slate-900"
                           placeholder="03XX XXXXXXX"
                         />
                      </div>
                    </div>
                    <div className="md:col-span-2 space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Landing Address</label>
                      <div className="relative">
                         <MapPin size={18} className="absolute left-6 top-6 text-slate-300" />
                         <textarea
                           value={shippingInfo.address}
                           onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                           className="w-full pl-14 pr-8 py-6 bg-slate-50 rounded-[2rem] border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-bold text-slate-900 h-32 resize-none"
                           placeholder="Full warehouse or office location..."
                         />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Deployment City</label>
                      <input
                        type="text"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        className="w-full px-8 py-5 bg-slate-50 rounded-[2rem] border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-bold text-slate-900"
                        placeholder="Islamabad..."
                      />
                    </div>
                  </div>

                  <div className="pt-10 flex justify-center">
                    <button
                      onClick={() => setCurrentStep(1)}
                      disabled={!shippingInfo.fullName || !shippingInfo.address || !shippingInfo.phone || !shippingInfo.email}
                      className="primary-btn px-16 py-6 text-xl shadow-2xl flex items-center gap-4 disabled:opacity-30 disabled:scale-100"
                    >
                      <span>Authorize Logistics</span>
                      <ChevronRight size={24} />
                    </button>
                  </div>
                </motion.div>
              )}

              {currentStep === 1 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-12 relative z-10"
                >
                  <div className="flex flex-col items-center text-center space-y-4 mb-8">
                    <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center shadow-inner">
                       <CreditCard size={32} />
                    </div>
                    <div>
                      <h2 className="text-4xl font-black text-slate-900 tracking-tight">Payment Protocol</h2>
                      <p className="text-slate-500 font-medium italic">Fuel the procurement with your preferred method!</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8">
                    <div className="p-10 rounded-[3rem] border-4 border-primary bg-primary/5 text-center space-y-6 flex flex-col items-center">
                       <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl border border-primary/10">
                          <Truck className="text-slate-900" size={32} />
                       </div>
                       <div>
                          <p className="font-black text-slate-900 uppercase tracking-widest text-lg">Cash on Delivery</p>
                          <p className="text-slate-500 font-medium italic mt-2">Pay when your hardware assets arrive at your destination!</p>
                       </div>
                    </div>
                  </div>

                  {paymentMethod === 'Cash on Delivery' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                       <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-4">Deployment Instructions / Log</label>
                       <textarea
                         value={orderMessage}
                         onChange={(e) => setOrderMessage(e.target.value)}
                         className="w-full px-8 py-5 bg-slate-50 rounded-[2rem] border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-bold text-slate-900 h-24 resize-none"
                         placeholder="e.g. Call before arrival at warehouse..."
                       />
                    </motion.div>
                  )}

                  <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <button
                      onClick={() => setCurrentStep(0)}
                      className="text-sm font-black uppercase tracking-widest text-slate-300 hover:text-primary transition-all"
                    >
                      ← Return to Logistics
                    </button>
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="primary-btn px-16 py-6 text-xl shadow-xl shadow-primary/20"
                    >
                      Final Scan & Review
                    </button>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-12 relative z-10"
                >
                  <div className="flex flex-col items-center text-center space-y-4 mb-8">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
                       <CheckCircle2 size={32} />
                    </div>
                    <div>
                      <h2 className="text-4xl font-black text-slate-900 tracking-tight">Final Transmission</h2>
                      <p className="text-slate-500 font-medium italic">Validate the manifest for deployment.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                     <div className="space-y-8">
                        <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 space-y-6">
                           <div>
                              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4 italic">Target Destination</h4>
                              <p className="text-slate-900 font-black text-2xl tracking-tight leading-none">{shippingInfo.fullName}</p>
                              <p className="text-slate-400 font-bold text-sm mt-3">{shippingInfo.email}</p>
                              <p className="text-slate-500 font-medium text-lg mt-4 leading-relaxed">{shippingInfo.address}, {shippingInfo.city}</p>
                           </div>
                           <div className="pt-6 border-t border-slate-200">
                              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4 italic">Funding Protocol</h4>
                              <p className="text-slate-900 font-black uppercase tracking-widest text-xl">{paymentMethod}</p>
                           </div>
                        </div>
                     </div>

                     <div className="p-10 bg-slate-900 text-white rounded-[3rem] space-y-8 shadow-3xl">
                        <h4 className="text-xs font-black uppercase tracking-widest opacity-40 italic">Inventory Manifest Summary</h4>
                        <div className="space-y-4">
                          <div className="flex justify-between font-bold">
                             <span className="opacity-50">Assets Indexed ({items.length})</span>
                             <span className="text-xl">{formatPrice(totalPrice)}</span>
                          </div>
                          <div className="flex justify-between font-bold">
                             <span className="opacity-50">Direct-Logistics</span>
                             {shippingFee === 0 ? (
                               <span className="text-emerald-500 uppercase text-xs tracking-[0.2em] font-black">Free Deployment</span>
                             ) : (
                               <span className="text-white text-lg">{formatPrice(shippingFee)}</span>
                             )}
                          </div>
                        </div>
                        <div className="h-px bg-white/10 my-8 rounded-full" />
                        <div className="flex justify-between items-end">
                           <div>
                              <p className="text-[10px] font-black uppercase opacity-40 mb-2">Total Sourcing Commitment</p>
                              <p className="text-5xl font-black italic tracking-tighter text-primary">{formatPrice(finalTotal)}</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="text-sm font-black uppercase tracking-widest text-slate-300 hover:text-primary transition-all"
                    >
                      ← Reconfigure Payment
                    </button>
                    
                    <button
                      onClick={handlePlaceOrder}
                      disabled={loading}
                      className="primary-btn px-20 py-8 text-2xl flex items-center gap-4 hover:scale-105 active:scale-95 shadow-xl shadow-primary/30"
                    >
                      {loading ? (
                        <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <ShieldCheck size={32} />
                          <span>Finalize Deployment</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
