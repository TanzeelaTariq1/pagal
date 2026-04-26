import { motion } from 'motion/react';
import { Truck, Package, ShieldCheck, MapPin } from 'lucide-react';

export default function Logistics() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-950 text-slate-100">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <header className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
              <Truck className="w-3 h-3" />
              LOGISTICS_MANIFEST_V4
            </div>
            <h1 className="text-5xl font-bold tracking-tight">Logistics & Deployment</h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Global distribution networks engineered for speed and hardware integrity.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <Package className="w-8 h-8 text-blue-400" />
              <h3 className="font-bold">Static Shielding</h3>
              <p className="text-sm text-slate-500">Every unit is encased in premium ESD-shielded vacuum packaging.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
              <h3 className="font-bold">Real-time Check</h3>
              <p className="text-sm text-slate-500">Verification of thermal pads and physical pins prior to departure.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <MapPin className="w-8 h-8 text-amber-400" />
              <h3 className="font-bold">Tracked Arrival</h3>
              <p className="text-sm text-slate-500">Express air freight with end-to-end satellite tracking enabled.</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Shipping Zones</h2>
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50">
              <table className="w-full text-left">
                <thead className="bg-slate-800/50 text-xs font-mono text-slate-500 uppercase">
                  <tr>
                    <th className="px-6 py-4">Sector</th>
                    <th className="px-6 py-4">Delivery Window</th>
                    <th className="px-6 py-4">Carrier Protocol</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  <tr>
                    <td className="px-6 py-4 font-medium">North America</td>
                    <td className="px-6 py-4">2-3 Units/Days</td>
                    <td className="px-6 py-4">Alpha-Express</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Europe Union</td>
                    <td className="px-6 py-4">3-4 Units/Days</td>
                    <td className="px-6 py-4">Continental-Node</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Global South</td>
                    <td className="px-6 py-4">5-7 Units/Days</td>
                    <td className="px-6 py-4">Trans-Orbital</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
