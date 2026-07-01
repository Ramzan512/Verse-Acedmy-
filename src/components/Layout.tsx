import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Send, Twitter } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Force light mode
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    localStorage.setItem('theme', 'light');
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Blockchain", href: "/guide/blockchain" },
    { name: "Wallets", href: "/guide/wallets" },
    { name: "Crypto", href: "/guide/crypto" },
    { name: "NFTs", href: "/guide/nfts" },
    { name: "DeFi", href: "/guide/defi" },
    { name: "DAOs", href: "/guide/daos" },
    { name: "Security", href: "/guide/security" },
  ];

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen relative flex flex-col overflow-x-hidden selection:bg-verse-blue/10 bg-white text-slate-900">
      
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img src="https://i.postimg.cc/zBjwVDSd/IMG-20260531-120027.png" alt="Verse Logo" className="w-10 h-10 object-contain shadow-sm rounded-xl group-hover:shadow-md transition-all group-hover:-translate-y-0.5" />
            <span className="font-display font-bold text-2xl tracking-tight text-slate-900 group-hover:text-verse-blue transition-colors">
              Verse Academy
            </span>
          </Link>

          {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              <ul className="flex gap-6">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className={`text-sm font-medium transition-colors hover:text-verse-blue ${
                        location.pathname === link.href 
                          ? "text-verse-blue border-b-2 border-verse-gold pb-1" 
                          : "text-slate-600"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-4 ml-4 border-l border-slate-200 pl-6">
                <div className="relative group/search hidden xl:block">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <input type="text" placeholder="Search topics..." className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:border-verse-blue focus:ring-1 focus:ring-verse-blue bg-slate-50 w-[200px]" />
                </div>
                <button className="p-2 text-slate-400 hover:text-verse-blue hover:bg-slate-50 rounded-full transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </button>
                <img src="https://i.postimg.cc/zBjwVDSd/IMG-20260531-120027.png" alt="Profile" className="w-10 h-10 rounded-full object-contain bg-slate-50 p-1 border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-all" />
              </div>
            </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md hover:bg-slate-100 text-slate-600 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-t border-slate-200 overflow-hidden rounded-none shadow-xl"
            >
              <ul className="flex flex-col py-4 px-6 gap-2">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className={`block text-base font-medium py-3 px-4 rounded-xl ${
                        location.pathname === link.href 
                        ? "bg-verse-blue/10 text-verse-blue border-l-4 border-verse-gold" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-l-4 border-transparent"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="px-6 pb-6 pt-2 flex items-center gap-4">
                <a href="https://t.me/GetVerse" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 text-sm font-bold text-white bg-verse-blue px-4 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-sm">
                  <Send className="w-4 h-4" />
                  <span>Join Telegram</span>
                </a>
                <a href="https://x.com/VerseEcosystem" target="_blank" rel="noopener noreferrer" className="p-3 text-slate-600 hover:text-verse-blue hover:bg-blue-50 border border-slate-200 rounded-xl transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 mt-20">
        <Outlet />
      </main>

      {/* Premium Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-5 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <img src="https://i.postimg.cc/zBjwVDSd/IMG-20260531-120027.png" alt="Verse Logo" className="w-10 h-10 object-contain shadow-sm rounded-xl" />
                <span className="font-display font-bold text-2xl tracking-tight text-slate-900">
                  Verse Web3 Academy
                </span>
              </div>
              <p className="text-slate-600 max-w-sm mb-6 leading-relaxed">
                Empowering the next generation of internet users with high-end, accessible Web3 education. The future is decentralized.
              </p>
              <div className="flex gap-4">
                <a href="https://t.me/GetVerse" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:text-verse-blue hover:border-verse-blue transition-all text-slate-400 border border-slate-200">
                  <Send className="w-4 h-4" />
                </a>
                <a href="https://x.com/VerseEcosystem" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:text-verse-blue hover:border-verse-blue transition-all text-slate-400 border border-slate-200">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-bold mb-6 text-slate-900 text-lg">Platform</h4>
              <ul className="space-y-4">
                <li><Link to="/guide/blockchain" className="text-slate-600 hover:text-verse-blue transition-colors">Learn Blockchain</Link></li>
                <li><Link to="/guide/wallets" className="text-slate-600 hover:text-verse-blue transition-colors">Wallet Guide</Link></li>
                <li><Link to="/guide/security" className="text-slate-600 hover:text-verse-blue transition-colors">Web3 Security</Link></li>
                <li><Link to="/#quiz" className="text-slate-600 hover:text-verse-blue transition-colors">Interactive Quiz</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold mb-6 text-slate-900 text-lg">Ecosystem</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-600 hover:text-verse-blue transition-colors">Ethereum Foundation</a></li>
                <li><a href="#" className="text-slate-600 hover:text-verse-blue transition-colors">Bitcoin Whitepaper</a></li>
                <li><a href="#" className="text-slate-600 hover:text-verse-blue transition-colors">DeFi Pulse</a></li>
                <li><a href="#" className="text-slate-600 hover:text-verse-blue transition-colors">Web3 Glossary</a></li>
              </ul>
            </div>
            
            <div className="flex flex-col">
              <h4 className="font-display font-bold mb-6 text-slate-900 text-lg">Community</h4>
              <div className="flex flex-col gap-3">
                <a 
                  href="https://t.me/GetVerse" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 hover:border-[#0088cc] hover:shadow-md rounded-xl text-slate-700 hover:text-[#0088cc] font-medium transition-all group"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#0088cc] group-hover:scale-110 transition-transform">
                    <path d="M12 0C5.37273 0 0 5.37273 0 12C0 18.6273 5.37273 24 12 24C18.6273 24 24 18.6273 24 12C24 5.37273 18.6273 0 12 0ZM17.6591 8.52273L15.6818 17.8091C15.5318 18.4909 15.1227 18.6545 14.55 18.3364L11.4182 16.0273L9.90909 17.4818C9.74545 17.6455 9.60909 17.7818 9.29091 17.7818L9.51818 14.5818L15.3409 9.31364C15.5909 9.09091 15.2864 8.96364 14.9591 9.18182L7.75455 13.7227L4.65455 12.75C3.98182 12.5409 3.96818 12.0773 4.79545 11.7545L16.9227 7.07727C17.4864 6.87273 17.9773 7.20455 17.6591 8.52273Z" fill="currentColor"/>
                  </svg>
                  Join Telegram
                </a>
                <a 
                  href="https://x.com/VerseEcosystem" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 hover:border-slate-900 hover:shadow-md rounded-xl text-slate-700 hover:text-slate-900 font-medium transition-all group"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current text-slate-900 group-hover:scale-110 transition-transform ml-0.5 mr-0.5">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                  </svg>
                  Follow on X
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Verse Web3 Academy. Built for the Verse Community.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-verse-blue transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-verse-blue transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
