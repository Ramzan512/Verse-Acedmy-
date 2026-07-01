import { motion } from 'motion/react';
import { ArrowRight, Hexagon, Cpu, Coins, Box, Send, Twitter, Shield, Bitcoin, HelpCircle, FileText, CheckCircle2 } from 'lucide-react';
import Modules from './Modules';
import Roadmap from './Roadmap';
import QuickTips from './QuickTips';
import Quiz from './Quiz';

export default function Home() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 selection:bg-verse-blue/20 pt-24 md:pt-32 pb-12 overflow-hidden">
      {/* Hero Section Container */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8">
        <section id="home" className="relative bg-white rounded-[2.5rem] shadow-[0_8px_40px_rgba(37,99,235,0.06)] border border-slate-200/80 overflow-hidden flex flex-col-reverse lg:flex-row items-center gap-12 p-8 md:p-16 lg:p-20 min-h-[750px]">
          
          {/* Animated Background Gradients */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-50/50 via-cyan-50/20 to-purple-50/30 blur-[100px] rounded-full pointer-events-none -z-10" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-50/50 blur-[80px] rounded-full pointer-events-none -z-10" />
          <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-purple-50/40 blur-[80px] rounded-full pointer-events-none -z-10 -translate-y-1/2" />

          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left z-10 w-full flex flex-col justify-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50/80 text-verse-blue font-semibold text-sm mb-8 mx-auto lg:mx-0 w-max border border-blue-100/50"
            >
              <span className="w-2 h-2 rounded-full bg-verse-blue relative">
                <span className="absolute inset-0 rounded-full bg-verse-blue animate-ping opacity-75"></span>
              </span>
              Verse Web3 Academy
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-[72px] font-display font-bold tracking-tight text-slate-900 mb-6 leading-[1.05]"
            >
              Master Web3 <br className="hidden lg:block" />
              <div className="relative inline-block mt-2">
                <span className="text-verse-blue relative z-10">
                  The Premium Way
                </span>
                <svg className="absolute w-full h-4 -bottom-1 left-0 z-0 text-[#F59E0B]" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <path d="M2 15C50 5 150 5 198 15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-medium"
            >
              Your high-end educational platform for Blockchain, Crypto, NFTs, DeFi, DAOs, and Security. Elevate your knowledge.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a 
                href="#modules"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-verse-blue text-white font-bold hover:bg-blue-700 shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)] hover:-translate-y-1 transition-all group border border-transparent"
              >
                Start Learning
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-all" />
              </a>
              <a 
                href="#roadmap"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-verse-blue font-bold hover:bg-slate-50 transition-all border border-slate-200 hover:border-verse-blue/50 shadow-sm hover:shadow-md hover:-translate-y-1 group"
              >
                View Roadmap
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-all" />
              </a>
            </motion.div>
            
            {/* Statistics Row */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-14 flex flex-wrap justify-center lg:justify-start gap-8 md:gap-12"
            >
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-2xl font-bold text-slate-900 font-display">8+</div>
                <div className="text-sm text-slate-500 font-medium mt-1">Modules</div>
              </div>
              <div className="w-px h-12 bg-slate-200 hidden md:block"></div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-2xl font-bold text-slate-900 font-display">20+</div>
                <div className="text-sm text-slate-500 font-medium mt-1">Lessons</div>
              </div>
              <div className="w-px h-12 bg-slate-200 hidden md:block"></div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-2xl font-bold text-slate-900 font-display">100+</div>
                <div className="text-sm text-slate-500 font-medium mt-1">Quiz Questions</div>
              </div>
              <div className="w-px h-12 bg-slate-200 hidden md:block"></div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-2xl font-bold text-slate-900 font-display">100%</div>
                <div className="text-sm text-slate-500 font-medium mt-1">Beginner Friendly</div>
              </div>
            </motion.div>

            {/* Bottom Row: Socials + Powered By */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-14 flex flex-col xl:flex-row items-center justify-between gap-8 pt-8 border-t border-slate-100"
            >
              <div className="flex items-center gap-6">
                <span className="text-sm font-semibold text-slate-900">Community</span>
                <a href="https://t.me/GetVerse" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-500 hover:text-verse-blue transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-[#0088cc]/10 transition-colors">
                    <Send className="w-4 h-4 text-slate-600 group-hover:text-[#0088cc] ml-[-1px] mt-[1px]" />
                  </div>
                  Telegram
                </a>
                <a href="https://x.com/VerseEcosystem" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 transition-colors">
                    <Twitter className="w-4 h-4 text-slate-600 group-hover:text-slate-900" />
                  </div>
                  X (Twitter)
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Powered by</span>
                <div className="flex items-center gap-2">
                  <img src="https://i.postimg.cc/zBjwVDSd/IMG-20260531-120027.png" alt="Verse Logo" className="w-6 h-6 object-contain" />
                  <span className="text-slate-900 font-semibold text-sm tracking-tight">Verse Ecosystem</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side Illustration */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex-1 relative flex items-center justify-center min-h-[350px] sm:min-h-[450px] lg:min-h-[600px] w-full"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] flex items-center justify-center scale-[0.55] sm:scale-75 md:scale-[0.85] lg:scale-100 pointer-events-none">
            {/* Center Podium/Platform */}
            <div className="absolute top-[55%] w-[460px] h-[160px] bg-slate-50 rounded-[100%] border-b-8 border-slate-200 shadow-[0_20px_50px_rgba(37,99,235,0.08)] flex items-center justify-center z-10">
               <div className="w-[380px] h-[120px] bg-white rounded-[100%] border border-slate-100 shadow-inner flex items-center justify-center">
                 <div className="w-[300px] h-[90px] bg-blue-50/80 rounded-[100%] border-b-4 border-blue-100/50 flex items-center justify-center shadow-[inset_0_-10px_20px_rgba(37,99,235,0.05)]">
                    <div className="w-[220px] h-[70px] bg-blue-100/50 rounded-[100%] shadow-[0_0_40px_rgba(37,99,235,0.4)] border border-blue-200/50 flex items-center justify-center">
                       <div className="w-[140px] h-[40px] bg-verse-blue rounded-[100%] blur-[8px] opacity-70" />
                    </div>
                 </div>
               </div>
            </div>

            {/* Glowing Light Beam */}
            <div className="absolute top-[25%] w-[180px] h-[300px] bg-gradient-to-b from-transparent to-verse-blue/20 blur-2xl rounded-[100px] z-10" style={{ transform: 'perspective(100px) rotateX(40deg)' }} />

            {/* Center Floating Coin (Verse Logo) */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute z-30 flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-cyan-50 rounded-full p-2 shadow-[0_30px_60px_rgba(37,99,235,0.25),_inset_0_4px_10px_rgba(255,255,255,1)] border-[3px] border-white"
              style={{ top: "15%", width: "260px", height: "260px" }}
            >
              <div className="w-full h-full rounded-full bg-white p-4 shadow-[inset_0_0_30px_rgba(37,99,235,0.1)] flex items-center justify-center border border-slate-100 relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-verse-blue/5 to-purple-500/5 rounded-full z-0" />
                 <img src="https://i.postimg.cc/zBjwVDSd/IMG-20260531-120027.png" alt="Verse Logo" className="w-[190px] h-[190px] object-contain drop-shadow-[0_15px_25px_rgba(37,99,235,0.3)] z-10 relative" />
              </div>
            </motion.div>
            
            {/* Floating Orbit Icons */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
            >
              {/* NFT Hexagon */}
              <div className="absolute top-8 left-16 w-[76px] h-[76px] bg-white rounded-2xl flex items-center justify-center text-verse-blue border-[4px] border-white shadow-[0_15px_30px_rgba(37,99,235,0.15)]" style={{ transform: 'rotate(-360deg)' }}>
                <Hexagon className="w-10 h-10 absolute opacity-20" />
                <span className="font-display font-bold text-lg relative z-10">NFT</span>
              </div>
              
              {/* Bitcoin */}
              <div className="absolute top-20 right-12 w-[76px] h-[76px] bg-gradient-to-br from-[#F7931A] to-[#E87E04] rounded-full flex items-center justify-center text-white border-[4px] border-white shadow-[0_15px_30px_rgba(247,147,26,0.2)]" style={{ transform: 'rotate(-360deg)' }}>
                <Bitcoin className="w-10 h-10" />
              </div>
              
              {/* Ethereum */}
              <div className="absolute bottom-36 left-8 w-[76px] h-[76px] bg-gradient-to-br from-[#627EEA] to-[#4561CB] rounded-full flex items-center justify-center border-[4px] border-white shadow-[0_15px_30px_rgba(98,126,234,0.2)]" style={{ transform: 'rotate(-360deg)' }}>
                <svg width="24" height="38" viewBox="0 0 256 417" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M127.961 0L125.166 9.5V285.168L127.961 287.958L255.923 112.584L127.961 0Z" fill="white"/>
                  <path d="M127.962 0L0 112.584L127.962 287.958V154.158V0Z" fill="rgba(255,255,255,0.7)"/>
                  <path d="M127.961 312.187L126.386 314.106V416.332L127.961 417L255.999 136.697L127.961 312.187Z" fill="white"/>
                  <path d="M127.962 417V312.187L0 136.697L127.962 417Z" fill="rgba(255,255,255,0.7)"/>
                  <path d="M127.961 287.957L255.923 112.583L127.961 154.158V287.957Z" fill="rgba(255,255,255,0.5)"/>
                  <path d="M0 112.583L127.962 287.957V154.158L0 112.583Z" fill="rgba(255,255,255,0.7)"/>
                </svg>
              </div>
              
              {/* Security */}
              <div className="absolute bottom-28 right-16 w-[76px] h-[76px] bg-white rounded-full flex items-center justify-center text-verse-blue border-[4px] border-white shadow-[0_15px_30px_rgba(168,85,247,0.15)]" style={{ transform: 'rotate(-360deg)' }}>
                <Shield className="w-10 h-10 text-purple-500" />
              </div>
            </motion.div>
            
            {/* Inner Orbit Lines */}
            <div className="absolute w-[580px] h-[580px] z-10 border-2 border-slate-200/60 rounded-full border-dashed" />
            <div className="absolute w-[440px] h-[440px] z-10 border-2 border-verse-blue/10 rounded-full" />
            <div className="absolute w-[720px] h-[720px] z-0 border border-slate-100 rounded-full" />
            
            {/* Small decorative dots */}
            <div className="absolute top-[12%] left-[30%] w-4 h-4 bg-[#F59E0B] rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
            <div className="absolute bottom-[15%] right-[20%] w-5 h-5 bg-verse-blue rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
            <div className="absolute top-[30%] right-[10%] w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
            <div className="absolute bottom-[40%] left-[5%] w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
            </div>
          </motion.div>
        </section>
      </div>

      <div className="bg-slate-50 border-y border-slate-100 py-12">
        <Modules />
      </div>
      <Roadmap />
      <div className="bg-slate-50 border-y border-slate-100 py-12">
        <QuickTips />
      </div>
      <Quiz />
    </div>
  );
}
