import { ReactNode, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, Clock, Tag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface GuideLayoutProps {
  title: string;
  description: string;
  icon: ReactNode;
  readTime: string;
  category: string;
  children: ReactNode;
  toc?: { id: string, title: string }[];
}

export default function GuideLayout({
  title,
  description,
  icon,
  readTime,
  category,
  children,
  toc
}: GuideLayoutProps) {
  const { hash } = useLocation();

  useEffect(() => {
    // Scroll to top on page load if no hash
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  useEffect(() => {
    // Handle hash links
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [hash]);

  const handleTocClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 pt-24 lg:flex lg:gap-12 items-start relative z-10 bg-white">
      
      {/* Sidebar TOC - Desktop */}
      {toc && (
        <div className="lg:w-64 flex-shrink-0 hidden lg:block">
          <div className="sticky top-32 glass-card bg-slate-50 p-6 rounded-3xl border border-slate-200">
            <h4 className="font-semibold mb-4 text-slate-900 uppercase tracking-wider text-sm flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-verse-blue" /> On this page
            </h4>
            <ul className="space-y-3 border-l-2 border-slate-200 ml-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleTocClick(e, item.id)}
                    className="pl-4 text-sm text-slate-600 hover:text-verse-blue hover:border-verse-blue border-l-2 -ml-[2px] border-transparent transition-all block"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Main Content */}
      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 bg-white rounded-3xl p-8 md:p-16 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-verse-blue/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
        
        <Link to="/#modules" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-verse-blue mb-10 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Modules
        </Link>

        <header className="mb-16 relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-verse-accent text-verse-blue flex items-center justify-center shadow-sm ring-2 ring-verse-gold/50 ring-offset-2">
              {icon}
            </div>
            <div>
              <div className="flex items-center gap-3 text-sm text-slate-500 font-medium mb-1">
                <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full border border-slate-200 text-verse-blue"><Tag className="w-3.5 h-3.5" /> {category}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {readTime}</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6 tracking-tight">{title}</h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
            {description}
          </p>
        </header>

        <div className="prose prose-slate prose-lg max-w-none relative z-10
          prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-slate-900
          prose-headings:scroll-mt-32
          prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-6 prose-h2:border-b prose-h2:pb-4 prose-h2:border-slate-200
          prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
          prose-p:leading-relaxed prose-p:text-slate-600
          prose-a:text-verse-blue prose-a:no-underline hover:prose-a:text-blue-700 prose-a:transition-colors
          prose-strong:text-slate-900
          prose-ul:text-slate-600 prose-li:marker:text-verse-blue
          prose-code:text-verse-blue prose-code:bg-blue-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none"
        >
          {children}
        </div>
      </motion.article>
    </div>
  );
}
