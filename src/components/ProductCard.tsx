import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Eye, Heart, Star } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { formatPrice, cn } from '../lib/utils';
import { Link, useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();
  const isFav = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10, rotateX: 5, rotateY: 5, scale: 1.02 }}
      viewport={{ once: true }}
      className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 transform-gpu"
      style={{ perspective: 1000 }}
    >
      {/* Product Image Area */}
      <div 
        className="relative aspect-[4/5] overflow-hidden bg-white flex items-center justify-center p-8 cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <motion.img
          src={product.imageURL}
          alt={product.name}
          whileHover={{ scale: 1.1, rotateZ: 2 }}
          className="w-full h-full object-contain transition-transform duration-500 ease-out z-10"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Badges */}
        {product.isFeatured && (
           <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded shadow-lg uppercase tracking-widest z-20">
             Featured
           </span>
        )}

        {/* Hover Actions */}
        <div className="absolute inset-x-4 bottom-4 flex gap-2 translate-y-24 group-hover:translate-y-0 transition-all duration-500 z-30">
           <button 
             onClick={(e) => {
               e.stopPropagation();
               addToCart(product);
             }}
             className="flex-grow bg-slate-900 text-white font-bold py-3 rounded-lg text-xs flex items-center justify-center gap-2 hover:bg-primary transition-colors shadow-xl"
           >
             <ShoppingCart size={14} /> Add To Cart
           </button>
           <button 
             onClick={(e) => {
               e.stopPropagation();
               toggleWishlist(product);
             }}
             className={cn(
               "w-11 h-11 rounded-lg border flex items-center justify-center transition-all bg-white shadow-xl",
               isFav ? "text-rose-500 border-rose-100" : "text-slate-400 border-slate-100 hover:text-rose-500"
             )}
           >
             <Heart size={18} fill={isFav ? "currentColor" : "none"} />
           </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {product.category}
          </p>
          <div className="flex items-center gap-1 text-amber-400 bg-amber-50 px-2 py-0.5 rounded text-[10px] font-bold">
             <Star size={10} fill="currentColor" />
             <span>{product.rating || '5.0'}</span>
          </div>
        </div>

        <h3 
          className="font-bold text-slate-900 line-clamp-2 min-h-[3rem] group-hover:text-primary transition-colors text-lg"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.name}
        </h3>

        <div className="flex items-end justify-between pt-2 border-t border-slate-50">
           <div>
              <p className="text-2xl font-extrabold text-slate-900">
                {formatPrice(product.price)}
              </p>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">Instock: {product.stock} Units</p>
           </div>
           
           <button 
             onClick={() => navigate(`/product/${product.id}`)}
             className="p-2.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-primary hover:text-white transition-all shadow-sm"
           >
             <Eye size={18} />
           </button>
        </div>
      </div>
    </motion.div>
  );
}
