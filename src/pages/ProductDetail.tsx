import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Heart, Share2, Plus, Minus, Star, Truck, ShieldCheck, RefreshCw, Send, User, MessageSquare, Gauge, Cpu, Box, Smile } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { useAuth } from '../hooks/useAuth';
import { formatPrice, cn } from '../lib/utils';
import { api } from '../services/api';
import { Product, Review } from '../types';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [flying, setFlying] = useState(false);
  
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState('');
  const [rating, setRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [joyCount, setJoyCount] = useState(0);

  const reactWithJoy = () => {
    setJoyCount(prev => prev + 1);
    // Trigger a system diagnostic burst for animations
    window.dispatchEvent(new CustomEvent('tern-sys-burst', { 
      detail: { x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight } 
    }));
  };

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
        try {
          const p = await api.products.getById(id);
          setProduct(p);
          const r = await api.reviews.getByProduct(id);
          setReviews(r);
        } catch (err) {
          console.error(err);
        }
    };
    fetchData();
  }, [id]);

  if (!product) return (
    <div className="h-screen flex flex-col items-center justify-center gap-6 bg-white">
      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center shadow-2xl animate-pulse border border-primary/20">
        <Cpu size={32} className="text-primary" />
      </div>
      <p className="font-bold text-xl text-slate-400 italic font-mono uppercase tracking-[0.2em] animate-pulse">Initializing components...</p>
    </div>
  );

  const handleAddToCart = () => {
    setFlying(true);
    for (let i = 0; i < quantity; i++) {
        addToCart(product);
    }
    setTimeout(() => setFlying(false), 1000);
  };

  return (
    <div className="min-h-screen bg-tech-slate tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* Left: Images with 3D Interaction */}
          <div className="space-y-10 lg:sticky lg:top-32">
            <motion.div 
              style={{ perspective: 1000 }}
              initial={{ opacity: 0, rotateY: -30 }}
              animate={{ opacity: 1, rotateY: 0 }}
              className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-2xl group p-16 transition-all hover:border-tech-blue/30 perspective-1000 preserve-3d"
            >
              <div className="absolute inset-x-8 top-8 flex justify-between items-center z-20">
                 <div className="bg-tech-blue/10 border border-tech-blue/30 px-4 py-1.5 rounded-lg text-tech-blue font-mono text-[10px] uppercase tracking-[0.3em]">
                    Unit_ID: {product.id.slice(0, 8)}
                 </div>
                 <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-tech-cyan animate-pulse" />
                    <div className="w-2 h-2 rounded-full bg-tech-blue animate-pulse" style={{ animationDelay: '0.5s' }} />
                 </div>
              </div>

              <motion.img
                key={activeImage}
                initial={{ opacity: 0, translateZ: -100 }}
                animate={{ opacity: 1, translateZ: 50 }}
                src={product.imageURL}
                alt={product.name}
                className="w-full h-full object-contain transition-all duration-700 pointer-events-none drop-shadow-[0_0_30px_rgba(59,130,246,0.1)]"
                referrerPolicy="no-referrer"
              />
              
              <AnimatePresence>
                {flying && (
                   <motion.div
                     initial={{ scale: 1, x: 0, y: 0, opacity: 1, rotateZ: 0 }}
                     animate={{ scale: 0.1, x: 800, y: -400, opacity: 0, rotateZ: 45 }}
                     transition={{ duration: 0.8, ease: "circIn" }}
                     className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-tech-deep border border-tech-blue p-6 rounded-lg shadow-2xl pointer-events-none"
                   >
                     <img src={product.imageURL} className="w-24 h-24 object-contain" referrerPolicy="no-referrer" />
                   </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            
            <div className="flex gap-6 overflow-x-auto pb-4 px-2 no-scrollbar">
              {[product.imageURL, product.imageURL, product.imageURL].map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "w-28 h-28 rounded-xl bg-white border-2 transition-all p-4 flex-shrink-0 hover:scale-105 active:scale-95 group",
                    activeImage === i ? "border-tech-blue shadow-[0_0_20px_rgba(59,130,246,0.2)]" : "border-slate-100 opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} className="w-full h-full object-contain transition-all" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-12 lg:pt-4">
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-4">
                <span className="bg-tech-blue/10 text-tech-blue border border-tech-blue/30 px-6 py-2 rounded-lg font-mono font-black text-[10px] uppercase tracking-widest">
                  {product.category}
                </span>
                <div className="flex items-center gap-4 px-5 py-2 bg-white border border-slate-200 rounded-lg">
                  <span className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => <Star key={i} fill={i < Math.round(product.rating || 5) ? "currentColor" : "none"} size={14} />)}
                  </span>
                  <span className="text-slate-400 font-mono text-[9px] uppercase tracking-tighter">Verified Signals: {reviews.length}</span>
                </div>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter italic uppercase">
                {product.name}
              </h1>
              
              <div className="flex items-end gap-6">
                <p className="text-5xl font-black text-primary tracking-tighter italic gradient-text not-italic">
                  {formatPrice(product.price)}
                </p>
                <div className="h-8 w-[2px] bg-slate-200 rotate-12" />
                <p className="text-slate-400 font-mono text-xs uppercase tracking-widest mb-2">Excl. Deployment VAT</p>
              </div>
            </div>

            <p className="text-slate-600 text-xl leading-relaxed font-medium border-l-4 border-tech-blue pl-8 py-2 bg-blue-50 rounded-r-xl">
              {product.description}
            </p>

            <div className="space-y-10">
               <div className="flex items-center gap-10">
                 <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1.5 shadow-inner">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-14 h-14 bg-slate-50 border border-slate-200 text-slate-900 rounded-md flex items-center justify-center hover:bg-slate-100 transition-all"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="w-16 text-center font-black text-2xl text-slate-900 font-mono z-10">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-14 h-14 bg-slate-50 border border-slate-200 text-slate-900 rounded-md flex items-center justify-center hover:bg-slate-100 transition-all"
                    >
                      <Plus size={20} />
                    </button>
                 </div>
                 
                 <div className="font-mono text-[10px] font-black uppercase tracking-[0.2em] space-y-1">
                    {product.stock > 0 ? (
                       <div className="text-tech-cyan flex items-center gap-3">
                         <div className="w-2.5 h-2.5 bg-current rounded-full animate-pulse shadow-[0_0_10px_currentColor]" />
                         {product.stock} Units Stable in Inventory
                       </div>
                    ) : (
                       <div className="text-rose-500 animate-pulse">Inventory_Depleted: 404_FAIL</div>
                    )}
                 </div>
               </div>

               <div className="flex gap-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className="flex-grow tech-btn h-20 text-xl flex items-center justify-center gap-4 shadow-2xl relative overflow-hidden group uppercase tracking-widest italic"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                    <ShoppingCart size={24} />
                    <span>Initialize Checkout</span>
                  </motion.button>
                  
                  <button 
                    onClick={() => toggleWishlist(product)}
                    className={cn(
                      "w-20 h-20 rounded-xl flex items-center justify-center hover:scale-105 transition-all shadow-xl border",
                      isInWishlist(product.id) ? "bg-primary border-primary text-white shadow-primary/20 shadow-lg" : "bg-white border-slate-200 text-slate-400 hover:border-primary/50"
                    )}
                  >
                    <Heart size={28} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                  </button>
               </div>

               <div className="grid grid-cols-3 gap-6 pt-12 border-t border-slate-200">
                  {[
                    { icon: ShieldCheck, label: 'Secure-Boot', color: 'text-tech-blue' },
                    { icon: Gauge, label: 'Max Clock', color: 'text-tech-cyan' },
                    { icon: RefreshCw, label: '30D RMA', color: 'text-indigo-400' }
                  ].map((feat, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 group">
                       <div className={cn("w-16 h-16 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-lg transition-all group-hover:border-tech-blue group-hover:bg-tech-blue group-hover:text-white", feat.color)}>
                          <feat.icon size={28} strokeWidth={1.5} />
                       </div>
                       <p className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest">{feat.label}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-40 space-y-20">
           <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-slate-200 pb-12">
              <div className="space-y-4">
                 <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic">User <span className="gradient-text not-italic uppercase">Deployments</span></h2>
                 <p className="text-slate-400 font-mono text-sm tracking-widest uppercase italic leading-relaxed">// FEEDBACK_STREAM: ENCRYPTED</p>
              </div>
              <div className="bg-white px-10 py-6 rounded-2xl border border-slate-200 flex items-center gap-8 shadow-2xl">
                 <div className="text-right">
                    <p className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest mb-1">Architecture Trust</p>
                    <p className="text-4xl font-black text-slate-900 italic">4.9<span className="text-tech-blue">/</span>5</p>
                 </div>
                 <div className="w-16 h-16 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-tech-blue">
                    <Star size={32} fill="currentColor" className="animate-pulse" />
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              {/* Add Review Form */}
              <div className="bg-white p-10 rounded-3xl border border-slate-200 space-y-10 relative overflow-hidden shadow-2xl">
                 <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                    <MessageSquare size={120} />
                 </div>
                 <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">Submit <span className="text-tech-blue not-italic">Diagnostic</span> Table</h3>
                 {!user ? (
                   <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 space-y-6">
                      <p className="text-xl font-bold text-slate-900 italic">Authentication Header Required</p>
                      <button onClick={() => navigate('/login')} className="tech-btn px-10 py-3 text-xs uppercase tracking-widest font-mono">Sign_In_Google</button>
                   </div>
                 ) : (
                   <form 
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setSubmittingReview(true);
                      try {
                        const rev = await api.reviews.create({
                          productId: id,
                          userId: user.id,
                          userName: user.displayName,
                          userPhoto: user.photoURL,
                          rating,
                          comment: newReview
                        });
                        setReviews([rev, ...reviews]);
                        setNewReview('');
                        setRating(5);
                      } catch (err) {
                        console.error(err);
                      } finally {
                        setSubmittingReview(false);
                      }
                    }} 
                    className="space-y-8"
                   >
                      <div className="flex gap-4">
                         {[1, 2, 3, 4, 5].map((s) => (
                           <button 
                             key={s} 
                             type="button" 
                             onClick={() => setRating(s)}
                             className={cn(
                               "w-12 h-12 rounded-lg flex items-center justify-center transition-all border",
                               rating >= s ? "bg-tech-blue border-tech-blue text-white shadow-lg" : "bg-tech-slate text-slate-800 border-slate-800 hover:border-slate-700"
                             )}
                           >
                             <Star size={20} fill={rating >= s ? "currentColor" : "none"} />
                           </button>
                         ))}
                      </div>
                      <div className="relative">
                         <textarea 
                           required 
                           value={newReview}
                           onChange={(e) => setNewReview(e.target.value)}
                           className="w-full px-8 py-6 bg-tech-deep border border-slate-700 rounded-2xl font-bold text-white outline-none focus:border-tech-blue transition-all min-h-[150px] resize-none font-mono text-sm leading-relaxed" 
                           placeholder="Enter performance benchmark results or feedback manifest..."
                         />
                         <button 
                           type="submit" 
                           disabled={submittingReview}
                           className="absolute bottom-6 right-6 w-14 h-14 bg-tech-blue text-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-tech-blue/30 active:scale-95 transition-all disabled:opacity-50"
                         >
                           {submittingReview ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Send size={24} />}
                         </button>
                      </div>
                   </form>
                 )}
              </div>

              {/* Reviews List */}
              <div className="space-y-10">
                 {reviews.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                       <MessageSquare className="text-slate-100 mb-8" size={80} />
                       <p className="text-2xl font-black text-slate-300 uppercase tracking-widest italic">Empty Manifest: No logs stored</p>
                    </div>
                 ) : (
                   <div className="space-y-8 max-h-[800px] overflow-y-auto pr-6 custom-scrollbar no-scrollbar">
                      <AnimatePresence>
                        {reviews.map((rev) => (
                          <motion.div 
                            key={rev.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl group hover:border-tech-blue/50 transition-all relative overflow-hidden"
                          >
                             <div className="absolute top-0 right-0 bottom-0 w-1 bg-tech-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                             <div className="flex justify-between items-start mb-8">
                                <div className="flex items-center gap-6">
                                   <div className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden shadow-inner flex items-center justify-center ring-2 ring-slate-100 group-hover:ring-tech-blue/20 transition-all">
                                      {rev.userPhoto ? (
                                        <img src={rev.userPhoto} className="w-full h-full object-cover" />
                                      ) : (
                                        <User size={28} className="text-tech-blue opacity-50" />
                                      )}
                                   </div>
                                   <div>
                                      <p className="font-black text-slate-900 text-xl uppercase tracking-tighter italic">{rev.userName}</p>
                                      <p className="text-[10px] font-mono font-black uppercase text-slate-400 tracking-widest mt-1">
                                         {rev.createdAt?.seconds ? new Date(rev.createdAt.seconds * 1000).toISOString().split('T')[0] : 'REAL-TIME'}
                                      </p>
                                   </div>
                                </div>
                                <div className="flex gap-1 text-amber-400 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-100">
                                   {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < rev.rating ? "currentColor" : "none"} />)}
                                </div>
                             </div>
                             <p className="text-slate-600 font-medium leading-relaxed font-mono text-sm pl-4 border-l-2 border-slate-100 group-hover:border-tech-blue/30 transition-all italic">"{rev.comment}"</p>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                   </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
