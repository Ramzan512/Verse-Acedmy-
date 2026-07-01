import { premiumModules } from '../data';
import { ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Modules() {
  return (
    <section id="modules" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-slate-900">Web3 Learning Hub</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Master the ecosystem with our comprehensive, beautifully designed guides.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {premiumModules.map((mod, i) => {
          const Icon = (LucideIcons as any)[mod.icon];
          
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={mod.id}
              className="glass-card rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-2 hover:border-verse-blue/30 transition-all duration-300 relative bg-white"
            >
              {/* Optional top accent border */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity from-verse-blue to-blue-400" />
              
              <div className="p-8 flex-grow flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-verse-accent flex items-center justify-center mb-6 text-verse-blue group-hover:scale-110 group-hover:bg-verse-blue group-hover:text-white transition-all shadow-sm ring-2 ring-transparent group-hover:ring-verse-gold/50 group-hover:ring-offset-2">
                  {Icon && <Icon className="w-8 h-8" />}
                </div>
                
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3 group-hover:text-verse-blue transition-colors">{mod.title}</h3>
                <p className="text-slate-600 mb-6">{mod.description}</p>
                
                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-verse-blue" /> Key Concepts
                  </h4>
                  <ul className="space-y-2">
                    {mod.concepts.map((concept, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-verse-gold" />
                        {concept}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link 
                  to={`/guide/${mod.id}`}
                  className="mt-auto inline-flex items-center justify-center w-full py-3 px-4 rounded-xl bg-white hover:bg-verse-blue text-verse-blue hover:text-white font-medium border border-verse-blue/20 hover:border-verse-blue transition-all group/btn shadow-sm hover:shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 group-hover/btn:text-verse-gold transition-all" />
                </Link>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  );
}
