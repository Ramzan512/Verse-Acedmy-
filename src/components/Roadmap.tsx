import { roadmapSteps } from '../data';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 px-6 max-w-7xl mx-auto relative z-10 bg-white">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-slate-900">Your Journey to Web3</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Follow this animated roadmap to safely navigate and master the decentralized ecosystem.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Glowing Connecting Line */}
        <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-1 bg-slate-100 md:-translate-x-1/2 rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-verse-blue to-transparent"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </div>
        
        <div className="space-y-16">
          {roadmapSteps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2 }}
                className="relative flex items-center md:justify-between flex-col md:flex-row group"
              >
                {/* Desktop Left / Mobile Right Content */}
                <div className={`w-full md:w-[45%] pl-20 md:pl-0 ${isEven ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'}`}>
                  <Link to={`/guide/${step.id}`} className="block glass-card bg-white p-8 rounded-3xl hover:border-verse-blue hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)] transition-all duration-300 relative overflow-hidden group/card">
                    <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-32 h-32 bg-verse-blue/5 rounded-full blur-2xl group-hover/card:bg-verse-gold/10 transition-colors`} />
                    <span className="text-verse-blue font-bold text-sm tracking-widest uppercase mb-3 block group-hover/card:text-verse-gold transition-colors">
                      Phase {step.step}
                    </span>
                    <h3 className="text-2xl font-display font-bold mb-3 text-slate-900 group-hover/card:text-verse-blue transition-colors">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.description}</p>
                  </Link>
                </div>

                {/* Glowing Node */}
                <div className="absolute left-0 md:left-1/2 top-6 md:top-1/2 md:-translate-y-1/2 w-14 h-14 bg-white border-4 border-slate-200 rounded-full md:-translate-x-1/2 flex items-center justify-center z-10 group-hover:scale-125 group-hover:border-verse-gold group-hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300">
                  <span className="font-display font-bold text-slate-400 group-hover:text-verse-gold transition-colors">{step.step}</span>
                </div>

                {/* Empty space for alternating layout on desktop */}
                <div className={`hidden md:block w-[45%] ${isEven ? 'md:order-2' : ''}`} />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
