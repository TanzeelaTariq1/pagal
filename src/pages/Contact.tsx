import { motion } from 'motion/react';
import { Mail, MessageSquare, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSent(true);
        setFormData({ name: '', email: '', subject: 'General', message: '' });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setTimeout(() => setSent(false), 5000);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono">
                ENGINEER_ON_CALL
              </div>
              <h1 className="text-6xl font-bold tracking-tight">Contact Engineer</h1>
              <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
                Direct access to our hardware engineering team for specialized implementation support and bulk manifest inquiries.
              </p>
            </div>

            <div className="space-y-6 pt-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 uppercase">Secure Channel</div>
                  <div className="text-lg font-medium">sales@terntech.store</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 uppercase">Emergency Uplink</div>
                  <div className="text-lg font-medium">0316-4587553</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 uppercase">Physical Core</div>
                  <div className="text-lg font-medium text-sm">Office No. 11, Muhammadi Plaza, <br/>Jinnah Avenue, Blue Area, Islamabad</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 blur-3xl rounded-[3rem]" />
            <form onSubmit={handleSubmit} className="relative p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl">
               <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-xs font-mono text-slate-500 uppercase">Identity Name</label>
                   <input 
                     type="text" 
                     className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 placeholder:text-slate-700 outline-none focus:border-blue-500 transition-colors" 
                     placeholder="Full Name" 
                     value={formData.name}
                     onChange={(e) => setFormData({...formData, name: e.target.value})}
                     required 
                   />
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-mono text-slate-500 uppercase">Communication Email</label>
                   <input 
                     type="email" 
                     className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 placeholder:text-slate-700 outline-none focus:border-blue-500 transition-colors" 
                     placeholder="your@email.com" 
                     value={formData.email}
                     onChange={(e) => setFormData({...formData, email: e.target.value})}
                     required 
                   />
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-mono text-slate-500 uppercase">Manifest Subject</label>
                 <select 
                   className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors text-slate-400"
                   value={formData.subject}
                   onChange={(e) => setFormData({...formData, subject: e.target.value})}
                 >
                   <option>Bulk Deployment Query</option>
                   <option>Technical Implementation Hub</option>
                   <option>Warranty Claim Escalation</option>
                   <option>Other / General</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-mono text-slate-500 uppercase">The Transmission</label>
                 <textarea 
                   rows={5} 
                   className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 placeholder:text-slate-700 outline-none focus:border-blue-500 transition-colors" 
                   placeholder="Enter your message details..." 
                   value={formData.message}
                   onChange={(e) => setFormData({...formData, message: e.target.value})}
                   required
                 ></textarea>
               </div>
               <button 
                 type="submit"
                 disabled={sent || loading}
                 className={`w-full flex items-center justify-center gap-2 font-bold py-4 rounded-xl transition-all shadow-xl ${sent ? 'bg-emerald-500 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/30'}`}
               >
                 {sent ? (
                   <>Transmission Complete</>
                 ) : loading ? (
                   <>Initializing Connection...</>
                 ) : (
                   <>
                     <Send className="w-4 h-4" />
                     TRANSMIT MANIFEST
                   </>
                 )}
               </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
