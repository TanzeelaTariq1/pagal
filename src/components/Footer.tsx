import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, Phone, MapPin, Cpu, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-white/5 pt-24 pb-12 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20 relative">
          {/* Brand Identity */}
          <div className="space-y-8 relative z-10">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Cpu className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic group-hover:text-primary transition-colors">Tern Technologies</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs font-medium">
              Industrial grade hardware solutions for enterprise-scale deployments and high-performance computing systems. Engineered for reliability, distributed globally.
            </p>
          </div>

          {/* Registry Access */}
          <div className="space-y-8">
            <h4 className="font-bold uppercase tracking-widest text-xs text-primary border-l-2 border-primary pl-4">Registry Hub</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-400">
              <li><Link to="/inventory" className="hover:text-white transition-colors">Full Inventory Manifest</Link></li>
              <li><Link to="/shop?category=Processors" className="hover:text-white transition-colors">Computing Units</Link></li>
              <li><Link to="/shop?category=Networking" className="hover:text-white transition-colors">Networking Nodes</Link></li>
              <li><Link to="/shop?category=Storage" className="hover:text-white transition-colors">Data Storage Modules</Link></li>
            </ul>
          </div>

          {/* Infrastructure Support */}
          <div className="space-y-8">
            <h4 className="font-bold uppercase tracking-widest text-xs text-primary border-l-2 border-primary pl-4">Support Protocol</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-400">
              <li><Link to="/about" className="hover:text-white transition-colors">Technical Heritage</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Engineer</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors">Logistics & Deployment</Link></li>
              <li><Link to="/warranty" className="hover:text-white transition-colors">Warranty Registry</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <h4 className="font-bold uppercase tracking-widest text-xs text-blue-400 border-l-2 border-blue-400 pl-4">Contact Terminal</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="text-blue-400 shrink-0" size={18} />
                <div className="space-y-1">
                  <p className="text-white font-bold text-sm leading-tight text-slate-200">Headquarters</p>
                  <p className="text-slate-400 text-[11px] leading-relaxed">Office No. 11, Muhammadi Plaza, Jinnah Avenue, Blue Area, F-6/1, Islamabad</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-blue-400 shrink-0" size={18} />
                <p className="text-slate-200 font-bold text-sm">0316458 7553</p>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-blue-400 shrink-0" size={18} />
                <p className="text-slate-200 font-bold text-sm">sales@terntech.store</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-[10px] font-mono uppercase tracking-[0.2em]">
            © {currentYear} Tern Technologies Distribution Group // All Protocols Reserved.
          </div>
          <div className="flex gap-8 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <Link to="/legal#terms" className="hover:text-white transition-colors">Infrastructure Terms</Link>
            <Link to="/legal#privacy" className="hover:text-white transition-colors">Privacy Encryption</Link>
            <Link to="/legal#cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
