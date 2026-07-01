import { motion } from 'motion/react';
import { ShieldCheck, KeyRound, AlertTriangle } from 'lucide-react';

export default function QuickTips() {
  const tips = [
    {
      title: "Never Share Your Seed Phrase",
      description: "Anyone with your 12-24 words can access and drain your wallet. Keep it offline.",
      icon: KeyRound,
    },
    {
      title: "Verify Smart Contracts",
      description: "Before approving a transaction, double-check the URL and the contract permissions.",
      icon: ShieldCheck,
    },
    {
      title: "Use Hardware Wallets",
      description: "For long-term storage, cold wallets (like Ledger or Trezor) offer the best security.",
      icon: AlertTriangle,
    }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-slate-900">Quick Security Tips</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Essential knowledge to keep your digital assets safe in the Web3 ecosystem.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {tips.map((tip, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card bg-white p-8 rounded-3xl hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)] transition-all duration-300 relative overflow-hidden group"
          >
            <div className="w-14 h-14 rounded-2xl bg-verse-accent text-verse-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ring-2 ring-transparent group-hover:ring-verse-gold/50 group-hover:ring-offset-2">
              <tip.icon className="w-7 h-7" />
            </div>
            
            <h3 className="text-xl font-display font-bold text-slate-900 mb-3 group-hover:text-verse-blue transition-colors">{tip.title}</h3>
            <p className="text-slate-600 leading-relaxed">
              {tip.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
