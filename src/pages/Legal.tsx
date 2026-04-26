import { motion } from 'motion/react';
import { Shield, Lock, Fingerprint, EyeOff, FileCode } from 'lucide-react';

export default function Legal() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          <header className="text-center space-y-4">
             <div className="inline-block px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-[10px] font-mono uppercase tracking-[0.2em]">
               System Legal Framework
             </div>
             <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">Legal Compliance Center</h1>
             <p className="text-slate-500 max-w-xl mx-auto">
               The following documents outline the governance of our hardware distribution network and digital infrastructure.
             </p>
          </header>

          <div className="space-y-24">
            {/* Terms */}
            <section id="terms" className="scroll-mt-32 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <FileCode className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Infrastructure Terms</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400 leading-relaxed text-sm">
                <p>By engaging with Tern Technologies, you agree to our structural governance standards. We provide computational components as-is, subject to valid registry through our warranty portal.</p>
                <ul className="grid md:grid-cols-2 gap-4 list-none p-0">
                  <li className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">Use of hardware for high-frequency trading or massive server clusters requires an Enterprise License.</li>
                  <li className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">Modifications to physical silicon void the System Safety Guarantee instantly.</li>
                </ul>
              </div>
            </section>

            {/* Privacy */}
            <section id="privacy" className="scroll-mt-32 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Fingerprint className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Privacy Encryption</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400 leading-relaxed text-sm">
                <p>We treat your data with the same precision as our micro-architectures. All connection logs are encrypted with AES-256 standards at the node level.</p>
                <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 flex items-start gap-4">
                   <Lock className="w-5 h-5 text-slate-500 mt-1" />
                   <p className="m-0 italic">"Tern Technologies does not sell, lease, or distribute identity manifests to third-party data aggregators. Ever."</p>
                </div>
              </div>
            </section>

            {/* Cookies */}
            <section id="cookies" className="scroll-mt-32 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <EyeOff className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Cookie Policy</h2>
              </div>
              <div className="prose prose-invert max-w-none text-slate-400 leading-relaxed text-sm">
                <p>Our interface uses strictly necessary tokens to maintain your session state. We do not use persistent tracking cookies or shadow profiles.</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
