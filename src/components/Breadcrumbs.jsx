import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home, Utensils, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Don't show breadcrumbs on homepage
  if (location.pathname === '/') return null;

  // Get the current page name for the big title
  const currentPage = pathnames[pathnames.length - 1]?.replace(/-/g, ' ') || '';

  return (
    <div className="relative h-[300px] md:h-[400px] w-full flex items-center overflow-hidden mt-20 lg:mt-24">
      {/* Background Image with Parallax-esque effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=1600" 
          alt="Premium Food Background" 
          className="w-full h-full object-cover scale-110"
        />
        {/* Luxury Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f341d]/95 via-[#0f341d]/80 to-transparent" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="relative z-10 max-w-[1450px] mx-auto px-6 lg:px-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          {/* Label */}
          <div className="inline-flex items-center gap-2 text-[#fbc11a] font-black tracking-[0.4em] uppercase text-[10px] mb-6">
            <span className="w-10 h-[1px] bg-[#fbc11a]"></span>
            <Leaf size={12} className="animate-pulse" />
            Krishna Bhog Reserve
          </div>

          {/* Current Page Title */}
          <h1 
            className="text-5xl md:text-8xl font-black text-white leading-none tracking-tighter mb-8 capitalize"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {currentPage}
          </h1>

          {/* Navigation Path */}
          <nav className="flex items-center space-x-3 text-[11px] font-black uppercase tracking-[0.2em]">
            <Link 
              to="/" 
              className="flex items-center gap-2 text-white/60 hover:text-[#fbc11a] transition-all group"
            >
              <Home size={14} className="group-hover:scale-110 transition-transform" />
              <span>Royal Entry</span>
            </Link>

            {pathnames.map((name, index) => {
              const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
              const isLast = index === pathnames.length - 1;
              const displayName = name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');

              return (
                <React.Fragment key={name}>
                  <ChevronRight size={12} className="text-white/20" />
                  {isLast ? (
                    <span className="text-[#fbc11a] px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
                      {displayName}
                    </span>
                  ) : (
                    <Link 
                      to={routeTo} 
                      className="text-white/60 hover:text-white transition-colors"
                    >
                      {displayName}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </motion.div>
      </div>

      {/* Decorative SVG Pattern Overlay */}
      <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M100 0 L100 100 L0 100 Z" fill="white" />
        </svg>
      </div>
    </div>
  );
};

export default Breadcrumbs;
