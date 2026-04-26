import { motion } from 'motion/react';
import { History, Shield, Globe, Cpu } from 'lucide-react';

export default function Heritage() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-950 text-slate-100">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <header className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono">
              <History className="w-3 h-3" />
              SYSTEM_HISTORY_LOG
            </div>
            <h1 className="text-5xl font-bold tracking-tight">Technical Heritage</h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Forging the future of high-performance computing through decades of engineering excellence.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-8">
            <section className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-400">
                <Cpu className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">The Silicon Foundation</h2>
              <p className="text-slate-400 leading-relaxed">
                Tern Technologies began in a small research lab focused on thermal dissipation in microconductors. Our first patents in liquid cooling changed the industry standard for server-grade stability. 
              </p>
            </section>

            <section className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-600/20 flex items-center justify-center text-purple-400">
                <Globe className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">Global Infrastructure</h2>
              <p className="text-slate-400 leading-relaxed">
                Today, our components power everything from boutique gaming rigs to massive neural network training clusters across three continents. We believe that access to extreme hardware should be seamless and decentralized.
              </p>
            </section>
          </div>

          <article className="prose prose-invert max-w-none">
            <h3 className="text-slate-100">Our Mission</h3>
            <p className="text-slate-400">
              To provide the hardware foundation for the next level of human innovation. We don't just sell parts; we provide the raw power necessary to build worlds, simulate futures, and achieve the impossible.
            </p>
          </article>
        </motion.div>
      </div>
    </div>
  );
}
