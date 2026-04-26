import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, Cpu, Heart, ShieldCheck, Zap, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { cn } from '../lib/utils';

export default function Navbar() {
  const { user, profile, logout, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Hardware', path: '/shop' },
    { name: 'Logistics', path: '/shipping' },
    { name: 'Warranty', path: '/warranty' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-[1000] list-none transition-all duration-500",
      scrolled 
        ? "bg-white/90 backdrop-blur-xl border-b border-slate-100 py-3 shadow-sm" 
        : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg group-hover:scale-110 group-hover:rotate-6",
              scrolled ? "bg-primary text-white" : "bg-white text-primary"
            )}>
              <Cpu size={24} />
            </div>
            <span className={cn(
              "text-2xl font-black tracking-tighter uppercase italic transition-colors text-slate-900"
            )}>
              Tern <span className="text-primary not-italic font-medium">Technologies</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10 font-bold text-[11px] uppercase tracking-widest">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-slate-600 hover:text-primary transition-all relative group"
                )}
              >
                {link.name}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary rounded-full transition-all group-hover:w-full group-hover:opacity-100 opacity-0" />
              </Link>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-3 md:gap-5">
             {/* Search Shortcut */}
             <button 
               onClick={() => navigate('/shop')}
               className={cn(
                 "p-2.5 rounded-xl transition-all hidden md:flex text-slate-500 hover:bg-slate-50"
               )}
             >
                <Search size={20} />
             </button>

            <Link 
              to="/wishlist" 
              className={cn(
                "relative p-2.5 rounded-xl transition-all text-slate-500 hover:bg-slate-50"
              )}
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full" />
              )}
            </Link>

            <Link 
              to="/cart" 
              className={cn(
                "relative p-2.5 rounded-xl transition-all text-slate-500 hover:bg-slate-50"
              )}
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-primary text-white font-black text-[9px] w-5 h-5 flex items-center justify-center rounded-full shadow-lg"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>

            {isAdmin ? (
               <Link 
                 to="/admin" 
                 className="flex items-center gap-2 py-2 px-4 bg-primary/10 text-primary border border-primary/20 rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm"
               >
                 <ShieldCheck size={18} />
                 <span className="hidden xl:inline text-[10px] font-black uppercase tracking-tighter">Admin Portal</span>
               </Link>
            ) : user ? (
              <div className="hidden md:flex items-center gap-3">
                <Link 
                  to="/orders" 
                  className={cn(
                    "p-2.5 rounded-xl transition-all border text-slate-600 border-slate-100 bg-slate-50"
                  )}
                >
                  <User size={20} />
                </Link>
                <button
                  onClick={logout}
                  className="p-2.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className={cn(
                   "hidden md:block py-2.5 px-6 rounded-xl font-bold text-xs uppercase tracking-widest transition-all bg-slate-900 text-white shadow-xl hover:bg-primary"
                )}
              >
                Login Hub
              </button>
            )}

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-3 rounded-xl",
                scrolled ? "bg-slate-100 text-slate-900" : "bg-white/10 text-white"
              )}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="lg:hidden fixed inset-0 z-[999] bg-white p-6 pt-24"
          >
            <div className="space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-4xl font-black text-slate-900 uppercase italic tracking-tighter hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-10 border-t border-slate-100 flex flex-col gap-4">
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-3 bg-primary text-white py-5 rounded-xl font-bold uppercase tracking-widest shadow-xl shadow-primary/20"
                  >
                    <ShieldCheck size={20} />
                    Admin Portal
                  </Link>
                )}
                {!user && (
                   <button
                     onClick={() => { setIsMobileMenuOpen(false); navigate('/login'); }}
                     className="w-full primary-btn py-5"
                   >
                     Login Terminal
                   </button>
                )}
                {user && (
                   <button
                     onClick={() => { setIsMobileMenuOpen(false); logout(); }}
                     className="w-full bg-slate-100 text-slate-900 py-5 rounded-xl font-bold uppercase tracking-widest"
                   >
                     Sign Out
                   </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
