import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Plus, 
  Search, 
  TrendingUp, 
  DollarSign, 
  Clock,
  Edit,
  Trash2,
  ChevronRight,
  User,
  Phone,
  MapPin,
  Settings as SettingsIcon,
  Info,
  Truck,
  Star,
  CheckCircle2,
  XCircle,
  X as LucideX,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from '../services/api';
import { Product, Order, OrderStatus } from '../types';
import { formatPrice, cn } from '../lib/utils';
import { CATEGORIES } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function AdminDashboard() {
  const { isAdmin, loading, logout } = useAuth();
  const location = useLocation();

  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin) {
      navigate('/admin-login');
    }
  }, [isAdmin, loading, navigate]);

  if (loading || !isAdmin) return null;

  return (
    <div className="flex min-h-screen bg-slate-50 pt-0 font-sans">
      {/* Sidebar */}
      <aside className="w-80 bg-white/80 backdrop-blur-xl border-r border-slate-200 sticky top-0 h-screen hidden lg:block overflow-y-auto">
        <div className="p-10 mb-8">
           <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-primary text-white rounded-[1rem] flex items-center justify-center font-black text-2xl shadow-lg transition-transform group-hover:rotate-12">T</div>
              <span className="text-3xl font-black tracking-tight text-slate-900">TERN<span className="text-primary">TECH</span></span>
           </Link>
           <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-4">Command Center • v2.5</p>
        </div>
        
        <nav className="px-6 space-y-3">
           <AdminNavLink to="/admin" icon={<LayoutDashboard size={22} />} label="Overview" active={location.pathname === '/admin'} color="bg-blue-50" textColor="text-primary" />
           <AdminNavLink to="/admin/products" icon={<Package size={22} />} label="Products" active={location.pathname === '/admin/products'} color="bg-indigo-50" textColor="text-indigo-600" />
           <AdminNavLink to="/admin/orders" icon={<ShoppingBag size={22} />} label="Orders" active={location.pathname === '/admin/orders'} color="bg-cyan-50" textColor="text-cyan-600" />
           <AdminNavLink to="/admin/warranties" icon={<ShieldCheck size={22} />} label="Warranties" active={location.pathname === '/admin/warranties'} color="bg-emerald-50" textColor="text-emerald-600" />
           <AdminNavLink to="/admin/settings" icon={<SettingsIcon size={22} />} label="Settings" active={location.pathname === '/admin/settings'} color="bg-slate-50" textColor="text-slate-600" />
           <div className="pt-8 mt-8 border-t border-slate-200 space-y-3">
              <AdminNavLink to="/" icon={<ChevronRight size={20} />} label="Back to Store" color="bg-emerald-50" textColor="text-emerald-600" />
              <button 
                onClick={async () => {
                  await logout();
                  navigate('/admin-login');
                }}
                className="w-full flex items-center space-x-4 px-6 py-4 rounded-2xl font-bold text-slate-400 hover:bg-red-50 hover:text-red-600 transition-all group"
              >
                <div className="transition-transform group-hover:scale-110">
                  <LogOut size={22} />
                </div>
                <span>Terminal Exit</span>
              </button>
           </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-10 lg:p-16 overflow-x-hidden">
         <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/products" element={<ProductManagement />} />
            <Route path="/orders" element={<OrderManagement />} />
            <Route path="/warranties" element={<WarrantyManagement />} />
            <Route path="/settings" element={<Settings />} />
         </Routes>
      </main>
    </div>
  );
}

function AdminNavLink({ to, icon, label, active, color, textColor }: any) {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center space-x-4 px-6 py-4 rounded-2xl font-bold transition-all group",
        active ? cn(color, textColor, "shadow-sm scale-105") : "text-slate-400 hover:bg-slate-50"
      )}
    >
      <div className={cn("transition-transform group-hover:scale-110")}>
        {icon}
      </div>
      <span className="flex-grow">{label}</span>
      {active && <div className={cn("w-2 h-2 rounded-full animate-pulse", textColor.replace('text-', 'bg-'))} />}
    </Link>
  );
}

// --- Overview Component ---
const data = [
  { name: 'MON', sales: 4000, visits: 2400 },
  { name: 'TUE', sales: 3000, visits: 1398 },
  { name: 'WED', sales: 6000, visits: 9800 },
  { name: 'THU', sales: 2780, visits: 3908 },
  { name: 'FRI', sales: 1890, visits: 4800 },
  { name: 'SAT', sales: 9000, visits: 3800 },
  { name: 'SUN', sales: 12000, visits: 4300 },
];

function Overview() {
  const [dbStatus, setDbStatus] = useState<{ status: string, usingMongoDB: boolean } | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then(async r => {
        if (!r.ok) {
          const text = await r.text();
          setDbStatus({ status: `Error ${r.status}`, usingMongoDB: false });
          return;
        }
        const data = await r.json();
        setDbStatus(data);
      })
      .catch(err => {
        setDbStatus({ status: 'Offline', usingMongoDB: false });
      });
  }, []);

  const seedProducts = async () => {
    if (!window.confirm('Do you want to initialize the hardware catalog with sample products?')) return;
    
    try {
      const resp = await fetch('/api/seed', { method: 'POST' });
      const result = await resp.json();
      alert(result.message || 'Catalog Initialized Successfully!');
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert('Initialization failed: ' + err);
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
         <div className="space-y-2">
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">System <span className="text-primary">Analytics</span></h1>
            <p className="text-slate-400 font-medium italic">Monitoring hardware deployment and logistics efficiency.</p>
            <div className="flex items-center gap-3 mt-2">
                <div className={cn("w-2 h-2 rounded-full animate-pulse", dbStatus?.status === 'connected' ? "bg-emerald-500" : "bg-red-500")} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                   Database Core: {dbStatus?.status || 'Scanning...'}
                </span>
                {!dbStatus?.usingMongoDB && (
                  <span className="text-[10px] font-bold text-red-600 uppercase bg-red-100 px-2 py-0.5 rounded-full ml-2">
                    Fallback Mode
                  </span>
                )}
             </div>

         </div>
         <div className="bg-white p-6 rounded-[2rem] shadow-xl border border-slate-200 flex items-center gap-6">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
               <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Throughput</p>
              <p className="text-2xl font-black text-slate-900 leading-none mt-1">+24.5%</p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         <StatCard label="Revenue" value="Rs. 1.2M" icon={<DollarSign size={20} />} color="bg-blue-50" accent="text-primary" trend="+12%" />
         <StatCard label="Orders" value="1,248" icon={<ShoppingBag size={20} />} color="bg-indigo-50" accent="text-indigo-600" trend="+8%" />
         <StatCard label="In Stock" value="86%" icon={<Package size={20} />} color="bg-cyan-50" accent="text-cyan-600" trend="Stable" />
         <StatCard label="Subscribers" value="3.4k" icon={<Users size={20} />} color="bg-emerald-50" accent="text-emerald-600" trend="+15%" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
         <div className="xl:col-span-2 bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-200 relative overflow-hidden">
            <div className="flex justify-between items-center mb-12">
               <h3 className="text-2xl font-black text-slate-900 italic tracking-tight">Growth Archive</h3>
               <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 bg-primary rounded-full" />
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-3 h-3 bg-indigo-600 rounded-full" />
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Traffic</span>
                  </div>
               </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="sales" stroke="#1d4ed8" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                  <Area type="monotone" dataKey="visits" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorVisits)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl flex flex-col">
            <div className="flex items-center justify-between mb-10">
               <h3 className="text-xl font-bold tracking-tight">Live Terminal</h3>
               <div className="w-3 h-3 bg-primary rounded-full animate-ping" />
            </div>
            <div className="space-y-4 flex-grow overflow-y-auto pr-2 custom-scrollbar">
               {[1, 2, 3, 4, 5, 6].map((_, i) => (
                 <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center shrink-0">
                       <User size={20} />
                    </div>
                    <div>
                       <p className="font-bold text-sm">Operator #{340 + i}</p>
                       <p className="text-[10px] opacity-40 uppercase tracking-widest">3 seconds ago</p>
                    </div>
                    <div className="ml-auto font-black text-primary text-xs">Rs. 45,000</div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, trend, color, accent }: any) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-200 hover:scale-105 transition-all">
      <div className="flex justify-between items-start mb-6">
         <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg", color, accent)}>
            {icon}
         </div>
         <span className="text-[10px] font-black uppercase bg-slate-50 px-3 py-1 rounded-full text-slate-400 tracking-widest">{trend}</span>
      </div>
      <div>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{label}</p>
        <h4 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h4>
      </div>
    </div>
  );
}

// --- Product Management ---
function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const fetched = await api.products.getAll();
      setProducts(fetched);
    } catch (err: any) { 
      console.error(err);
      if (err.message.includes('503')) {
        alert('❌ Database Connection Failed! Please check your MONGODB_URI in the Settings menu. The database might not be connected.');
      } else {
        alert('Failed to fetch products: ' + err.message);
      }
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to remove this hardware component?')) {
      try {
        await api.products.delete(id);
        fetchProducts();
      } catch (err: any) {
        alert('Failed to delete: ' + err.message);
      }
    }
  };

  return (
    <div className="space-y-12">
       <div className="flex flex-col md:flex-row justify-between items-center gap-8">
         <div className="space-y-1">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Active <span className="text-primary">Inventory</span></h1>
            <p className="text-slate-400 font-medium italic">Manage hardware components and node availability.</p>
         </div>
         <button
           onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
           className="primary-btn pl-8 pr-10 flex items-center gap-3"
         >
           <Plus size={24} />
           <span>New Component</span>
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative md:col-span-2">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search catalog..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-16 pr-8 py-5 bg-white rounded-3xl font-bold text-slate-900 outline-none focus:ring-4 focus:ring-primary/5 transition-all border border-slate-200 shadow-sm"
          />
        </div>
        <div className="relative">
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-8 py-5 bg-white rounded-3xl font-bold text-slate-900 outline-none border border-slate-100 shadow-sm appearance-none cursor-pointer"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
          <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none" size={18} />
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden p-8">
         <table className="w-full text-left">
           <thead>
              <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
                 <th className="px-6 py-8">Component Name</th>
                 <th className="px-6 py-8">Collection</th>
                 <th className="px-6 py-8">Valuation</th>
                 <th className="px-6 py-8 text-center">Availability</th>
                 <th className="px-6 py-8 text-right">Actions</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-slate-50">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="group hover:bg-slate-50 transition-colors">
                   <td className="px-6 py-6">
                      <div className="flex items-center gap-4">
                         <div className="w-16 h-16 rounded-2xl bg-slate-50 overflow-hidden p-2 shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                            <img src={p.imageURL} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                         </div>
                         <div className="space-y-1">
                            <p className="font-bold text-slate-900">{p.name}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">#{p.id.slice(0, 8)}</p>
                         </div>
                      </div>
                   </td>
                   <td className="px-6 py-6">
                      <span className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">{p.category}</span>
                   </td>
                   <td className="px-6 py-6 font-black text-slate-900">{formatPrice(p.price)}</td>
                   <td className="px-6 py-6">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                           <div 
                             className={cn("h-full transition-all duration-1000 rounded-full", p.stock <= 5 ? "bg-red-500" : "bg-emerald-500")} 
                             style={{ width: `${Math.min((p.stock / 50) * 100, 100)}%` }} 
                           />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">{p.stock} Units</span>
                      </div>
                   </td>
                   <td className="px-6 py-6 text-right">
                      <div className="flex justify-end gap-3">
                         <button onClick={() => { setEditingProduct(p); setIsModalOpen(true); }} className="w-10 h-10 rounded-full bg-blue-50 text-primary flex items-center justify-center hover:scale-110 transition-all shadow-sm"><Edit size={18} /></button>
                         <button onClick={() => handleDelete(p.id)} className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:scale-110 transition-all shadow-sm"><Trash2 size={18} /></button>
                      </div>
                   </td>
                </tr>
              ))}
           </tbody>
         </table>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <ProductModal 
            onClose={() => setIsModalOpen(false)} 
            initialData={editingProduct} 
            onSuccess={fetchProducts}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ProductModal({ onClose, initialData, onSuccess }: any) {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    description: '',
    price: 0,
    category: 'Educational',
    imageURL: '',
    stock: 0,
    ageGroup: '3-5',
    isFeatured: false
  });
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imageURL: reader.result as string });
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (initialData) {
        await api.products.update(initialData.id, formData);
        alert('Component Mastery Refined!');
      } else {
        await api.products.create(formData);
        alert('New Component Deployed!');
      }
      
      if (onSuccess) {
        onSuccess();
      }
      onClose();
    } catch (err: any) { 
      console.error(err);
      alert('Operation Failed: ' + (err.details || err.message || 'Database error occurred. Check your connection.'));
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" />
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-3xl overflow-hidden">
         <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-blue-50/20">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">{initialData ? 'Refine Component' : 'New Component'}</h2>
            <button onClick={onClose} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:text-primary transition-all">
              <LucideX size={20} />
            </button>
         </div>
         
         <form onSubmit={handleSubmit} className="p-10 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Component Name</label>
               <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all" />
            </div>
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Valuation (PKR)</label>
                  <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Initial Units</label>
                  <input required type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: Number(e.target.value)})} className="w-full px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all" />
               </div>
            </div>
            <div className="space-y-4">
               <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Component Image (Upload or URL)</label>
               <div className="flex flex-col gap-4">
                  <div className="flex gap-4 items-center">
                    <label className="flex-grow cursor-pointer group">
                      <div className="w-full px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-400 border-2 border-dashed border-slate-100 group-hover:border-primary group-hover:bg-white transition-all text-center">
                        {uploading ? 'Processing Component...' : '✨ Upload Local Component Image'}
                      </div>
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                    <div className="text-[10px] font-black text-slate-200 uppercase tracking-widest">OR</div>
                    <input required type="url" value={formData.imageURL} onChange={e => setFormData({...formData, imageURL: e.target.value})} className="flex-[2] px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all" placeholder="Enter hardware URL..." />
                  </div>
                  
                  {formData.imageURL && (
                    <div className="relative group self-center">
                      <div className="w-40 h-40 rounded-[2rem] bg-white border-4 border-slate-50 overflow-hidden p-2 shadow-xl ring-8 ring-slate-100/10">
                        <img src={formData.imageURL} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, imageURL: ''})}
                        className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-red-500 hover:scale-110 transition-transform"
                      >
                        <LucideX size={20} />
                      </button>
                    </div>
                  )}
               </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Collection</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-900 outline-none focus:bg-white transition-all appearance-none cursor-pointer">
                     {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Performance Tier</label>
                  <select value={formData.ageGroup} onChange={e => setFormData({...formData, ageGroup: e.target.value})} className="w-full px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-900 outline-none focus:bg-white transition-all appearance-none cursor-pointer">
                     {['Essential', 'Professional', 'Enterprise', 'Extreme'].map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
               </div>
            </div>
            <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-3xl">
               <input type="checkbox" className="w-6 h-6 rounded-full border-2 border-slate-200 checked:bg-primary shrink-0" checked={formData.isFeatured} onChange={e => setFormData({...formData, isFeatured: e.target.checked})} />
               <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Mark as Featured Inventory</label>
            </div>

            <button type="submit" className="w-full primary-btn py-6 text-xl">
               {initialData ? 'Save Mastery' : 'Deploy Component'}
            </button>
         </form>
      </motion.div>
    </div>
  );
}

// --- Order Management ---
function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const fetched = await api.orders.getAll();
      setOrders(fetched);
    } catch (err) { console.error(err); }
  };

  const updateStatus = async (id: string, status: OrderStatus) => {
    await api.orders.update(id, { status, updatedAt: new Date() });
    fetchOrders();
  };

  return (
    <div className="space-y-12">
       <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Transaction <span className="text-indigo-600">History</span></h1>
          <p className="text-slate-400 font-medium italic">Oversee the distribution of hardware assets.</p>
       </div>
       
       <div className="space-y-10">
          {orders.map((order) => (
             <div key={order.id} className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-10 flex flex-col md:flex-row gap-12 relative overflow-hidden">
                <div className="md:w-1/3 space-y-6">
                   <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-2">Order Frequency</h4>
                      <p className="text-2xl font-black text-slate-900 leading-tight uppercase tracking-tight">Transmission <br/> #{order.id.slice(-6).toUpperCase()}</p>
                   </div>
                   
                   <div className="relative">
                      <select 
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value as OrderStatus)}
                        className={cn(
                          "w-full px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] outline-none appearance-none cursor-pointer transition-all pr-12 shadow-lg",
                          order.status === 'pending' && "bg-slate-100 text-slate-500 shadow-slate-200/50 hover:bg-slate-200",
                          order.status === 'paid' && "bg-blue-600 text-white shadow-blue-500/30 hover:bg-blue-700",
                          order.status === 'shipped' && "bg-indigo-600 text-white shadow-indigo-500/30 hover:bg-indigo-700",
                          order.status === 'delivered' && "bg-emerald-600 text-white shadow-emerald-500/30 hover:bg-emerald-700",
                          order.status === 'cancelled' && "bg-rose-600 text-white shadow-rose-500/30 hover:bg-rose-700"
                        )}
                      >
                         {['pending', 'paid', 'shipped', 'delivered', 'cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <ChevronRight size={14} className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 opacity-40 pointer-events-none" />
                   </div>

                   <div className="space-y-4 pt-6 border-t border-slate-50">
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center"><User size={14}/></div>
                         <p className="text-sm font-bold text-slate-900">{order.shippingAddress.fullName}</p>
                      </div>
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center"><Phone size={14}/></div>
                         <p className="text-sm font-bold text-slate-900">{order.shippingAddress.phone}</p>
                      </div>
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center"><MapPin size={14}/></div>
                         <p className="text-xs font-medium text-slate-400">{order.shippingAddress.address}, {order.shippingAddress.city}</p>
                      </div>
                   </div>
                </div>

                <div className="flex-grow p-8 bg-slate-50 rounded-[2.5rem] flex flex-col border border-slate-100">
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-6">Cargo Manifest</p>
                   <div className="space-y-3 flex-grow max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                      {order.items.map((item, i) => (
                         <div key={i} className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                            <span className="text-sm font-bold text-slate-900">{item.name} <span className="opacity-30 ml-2">x{item.quantity}</span></span>
                            <span className="font-bold text-slate-400 text-sm">{formatPrice(item.price * item.quantity)}</span>
                         </div>
                      ))}
                   </div>
                   <div className="mt-8 pt-6 border-t border-white flex justify-between items-end">
                      <div>
                         <p className="text-[10px] font-black uppercase text-slate-300 mb-1">Total Valuation (incl. {formatPrice(order.shippingFee || 0)} logistics)</p>
                         <p className="text-3xl font-black text-slate-900 tracking-tighter">{formatPrice(order.totalAmount)}</p>
                      </div>
                      <div className="text-right">
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{order.paymentMethod}</p>
                         {order.message && (
                           <div className="mt-2 p-3 bg-white rounded-xl text-[10px] italic text-slate-500 border border-slate-100 max-w-[200px]">
                                "{order.message}"
                           </div>
                         )}
                      </div>
                   </div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
}

// --- Warranty Management ---
function WarrantyManagement() {
  const [warranties, setWarranties] = useState<any[]>([]);

  useEffect(() => {
    fetchWarranties();
  }, []);

  const fetchWarranties = async () => {
    try {
      const fetched = await api.warranties.getAll();
      setWarranties(fetched);
    } catch (err) { console.error(err); }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await api.warranties.update(id, { status, updatedAt: new Date() });
      if (status === 'approved') {
        alert('Warranty Approved & Confirmation Email Transmitted');
      }
      fetchWarranties();
    } catch (err: any) {
      alert('Update failed: ' + err.message);
    }
  };

  return (
    <div className="space-y-12">
       <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Warranty <span className="text-emerald-500">Registry</span></h1>
          <p className="text-slate-400 font-medium italic">Audit hardware signatures and approve protection policies.</p>
       </div>
       
       <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden p-8">
          <table className="w-full text-left">
            <thead>
               <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
                  <th className="px-6 py-8">Operator / User</th>
                  <th className="px-6 py-8">Serial Number</th>
                  <th className="px-6 py-8">Manifest ID</th>
                  <th className="px-6 py-8">Status</th>
                  <th className="px-6 py-8 text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
               {warranties.map((w) => (
                 <tr key={w.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-6 font-bold text-slate-900">{w.userEmail}</td>
                    <td className="px-6 py-6 font-mono text-xs">{w.serialNumber}</td>
                    <td className="px-6 py-6 font-mono text-xs">{w.purchaseManifestId}</td>
                    <td className="px-6 py-6">
                       <span className={cn(
                         "px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest",
                         w.status === 'approved' ? "bg-emerald-50 text-emerald-600" :
                         w.status === 'rejected' ? "bg-red-50 text-red-600" :
                         "bg-amber-50 text-amber-600"
                       )}>
                         {w.status}
                       </span>
                    </td>
                    <td className="px-6 py-6 text-right">
                       <div className="flex justify-end gap-2">
                          {w.status === 'pending' && (
                            <>
                              <button 
                                onClick={() => updateStatus(w.id, 'approved')}
                                className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-[10px] font-black uppercase hover:bg-emerald-400 transition-all"
                              >
                                Approve
                              </button>
                              <button 
                                onClick={() => updateStatus(w.id, 'rejected')}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg text-[10px] font-black uppercase hover:bg-red-400 transition-all"
                              >
                                Reject
                              </button>
                            </>
                          )}
                       </div>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
          {warranties.length === 0 && (
            <div className="text-center py-20">
               <p className="text-slate-300 font-mono text-xs uppercase tracking-widest">No registries awaiting audit.</p>
            </div>
          )}
       </div>
    </div>
  );
}

// --- Settings Component ---
function Settings() {
  const [settings, setSettings] = useState({ freeShippingThreshold: 5000, shippingFee: 250 });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.settings.get('shipping').then(data => {
      if (data) setSettings(data);
    });
  }, []);

  const saveSettings = async () => {
    setSaving(true);
    try {
      await api.settings.save('shipping', settings);
      alert('System parameters locked in!');
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-12 max-w-2xl">
       {/* Settings UI */}
       <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">System <span className="text-emerald-500">Parameters</span></h1>
          <p className="text-slate-400 font-medium italic">Adjust the global logistics protocols for your distribution network.</p>
       </div>

       <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100 space-y-10">
          <div className="space-y-6">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-50 text-primary rounded-2xl flex items-center justify-center">
                   <Truck size={24} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Logistics Protocols</h3>
             </div>
             
             <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Free Logistics Threshold (Rs)</label>
                   <input 
                     type="number" 
                     value={settings.freeShippingThreshold} 
                     onChange={e => setSettings({...settings, freeShippingThreshold: Number(e.target.value)})}
                     className="w-full px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all" 
                   />
                   <p className="text-[10px] font-medium italic text-slate-400 ml-4">Orders above this amount will have zero logistics charges.</p>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Standard Logistics Fee (Rs)</label>
                   <input 
                     type="number" 
                     value={settings.shippingFee} 
                     onChange={e => setSettings({...settings, shippingFee: Number(e.target.value)})}
                     className="w-full px-8 py-5 bg-slate-50 rounded-3xl font-bold text-slate-900 outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all" 
                   />
                </div>
             </div>
          </div>

          <button 
            onClick={saveSettings}
            disabled={saving}
            className="w-full primary-btn py-6 text-xl shadow-xl shadow-primary/20"
          >
             {saving ? 'Updating System...' : 'Save Configuration'}
          </button>
       </div>

       <div className="bg-blue-50/10 p-8 rounded-[2.5rem] border border-primary/10 flex gap-6">
          <Info className="text-primary shrink-0" size={32} />
          <p className="text-sm font-medium text-slate-500 leading-relaxed italic">
             Remember, these changes affect all future hardware deployments. Ensure the balance of enterprise valuation is maintained!
          </p>
       </div>
    </div>
  );
}
