import { securityCards } from '../data';
import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Security() {
  return (
    <section id="security" className="py-20 px-6 max-w-7xl mx-auto bg-slate-50 dark:bg-slate-900/50 rounded-3xl my-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Web3 Security Center</h2>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          In Web3, you are your own bank. Learn how to protect your assets and stay safe from scams.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {securityCards.map((card, i) => {
          const Icon = (LucideIcons as any)[card.icon];
          
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/guide/security#${card.id}`}
                className="block h-full glass p-8 rounded-2xl relative overflow-hidden group hover:-translate-y-1 hover:border-red-500/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform translate-x-4 -translate-y-4">
                  {Icon && <Icon className="w-32 h-32 text-red-500" />}
                </div>
                
                <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform">
                  {Icon && <Icon className="w-7 h-7" />}
                </div>
                
                <h3 className="text-xl font-display font-semibold mb-3 relative z-10 text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">{card.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 relative z-10 leading-relaxed">
                  {card.description}
                </p>
              </Link>
            </motion.div>
          );
        })}
      </div>
      
      <div className="mt-12 text-center">
        <Link 
          to="/guide/security"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 font-medium hover:bg-red-500/20 transition-colors"
        >
          Read the Full Security Guide
        </Link>
      </div>
    </section>
  );
}
