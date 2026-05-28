import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronRight, Sparkles, Clock, MapPin, ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Activates the premium layout compression after scrolling 30px down
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Menu', to: '/shop' },
    { name: 'Blog', to: '/blog' },
    { name: 'About', to: '/about' },
    { name: 'Contact', to: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[100] transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-[#fdf7ef]/90 backdrop-blur-md shadow-[0_10px_30px_rgba(15,52,29,0.04)] border-b border-[#0f341d]/5'
            : 'bg-[#fdf7ef]'
        }`}
      >
        {/* PREMIUM TOP INFO BANNER (Collapses out of sight seamlessly on scroll) */}
        <div 
          className={`hidden lg:block bg-[#0f341d] transition-all duration-500 ease-in-out origin-top ${
            isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-10 opacity-100 shadow-[0_4px_20px_rgba(15,52,29,0.15)]'
          }`}
        >
          <div className="max-w-[1450px] h-full mx-auto px-10 flex items-center justify-between text-[11px] font-bold tracking-widest text-[#fdf7ef]/90 uppercase">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <MapPin size={12} className="text-[#fbc11a]" />
                <span className="text-white hover:text-[#fbc11a] transition-colors cursor-pointer">Rajwada Indore, MP</span>
              </span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="flex items-center gap-2">
                <Clock size={12} className="text-[#fbc11a]" />
                <span className="text-white">12:00 PM – 3:00 PM | 7:00 PM – 10:00 PM</span>
              </span>
            </div>
            <div className="flex items-center gap-4.5 text-white">
              <span className="flex items-center gap-1.5"><Sparkles size={12} className="text-[#fbc11a]"/> Freshly Prepared</span>
              <span className="text-white/20 text-[8px]">•</span>
              <span>Delivered On Time</span>
              <span className="text-white/20 text-[8px]">•</span>
              <span className="flex items-center gap-1.5">Made With Love <span className="text-[#e15a25]">❤️</span></span>
            </div>
          </div>
        </div>

        {/* MAIN NAVIGATION ROW */}
        <div className={`max-w-[1450px] mx-auto px-6 lg:px-10 flex items-center justify-between transition-all duration-500 ${
          isScrolled ? 'py-3' : 'py-5'
        }`}>
          
          {/* Brand Identity / Logo matching layout theme */}
          <Link to="/" className="relative z-[110] flex items-center gap-3 group">
            <div className="relative flex items-center gap-2.5">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#0f341d] flex items-center justify-center shadow-md shadow-emerald-950/10 transition-transform duration-500 group-hover:rotate-[360deg]">
                <span className="text-white text-xl">🍽️</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg md:text-2xl font-black text-[#0f341d] tracking-tight transition-colors duration-300 group-hover:text-[#e15a25]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Krishna <span className="text-[#e15a25]">Bhog</span>
                </span>
                <span className="text-[9px] font-bold text-gray-500 tracking-wider uppercase mt-0.5">
                  Ghar Jaisa, Dil Se Banaya 🌿
                </span>
              </div>
            </div>
          </Link>

          {/* Luxury Minimalist Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className={`relative px-4 py-2 text-[13px] font-bold tracking-wider uppercase transition-all duration-300 rounded-lg group text-[#0f341d]/80 hover:text-[#0f341d] hover:bg-[#0f341d]/5`}
              >
                <span>{link.name}</span>
                <span className="absolute bottom-1 left-1/2 right-1/2 h-[2px] bg-[#e15a25] rounded-full transition-all duration-300 group-hover:left-4 group-hover:right-4" />
              </Link>
            ))}
          </nav>

          {/* Premium Call to Action Area */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-3 mr-4">
              <Link to="/cart" className="w-10 h-10 rounded-xl bg-[#0f341d]/5 flex items-center justify-center text-[#0f341d] hover:bg-[#e15a25] hover:text-white transition-all duration-300">
                <ShoppingCart size={18} />
              </Link>
              <Link to="/account" className="w-10 h-10 rounded-xl bg-[#0f341d]/5 flex items-center justify-center text-[#0f341d] hover:bg-[#e15a25] hover:text-white transition-all duration-300">
                <User size={18} />
              </Link>
            </div>

            <a
              href="tel:+919893037937"
              className="hidden md:flex items-center gap-2.5 bg-[#0f341d] text-white px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase shadow-[0_10px_20px_rgba(15,52,29,0.15)] hover:bg-[#e15a25] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
            >
              <Phone size={13} className="text-[#fbc11a]" />
              <span>98930 37937</span>
            </a>

            {/* Premium Minimal Mobile Menu Trigger */}
            <button
              className="lg:hidden relative w-10 h-10 rounded-xl bg-[#0f341d]/5 hover:bg-[#0f341d]/10 flex items-center justify-center text-[#0f341d] transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* LUXURY SLIDE-IN MOBILE DRAWER PANEL */}
      <div
        className={`fixed inset-0 z-[99] bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div 
          className={`absolute top-0 right-0 h-full w-full max-w-[380px] bg-[#fdf7ef] p-6 pt-28 shadow-2xl flex flex-col justify-between transition-transform duration-500 ease-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Menu Navigation */}
          <nav className="flex flex-col space-y-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3.5 rounded-xl transition-all duration-300 group text-[#0f341d] hover:bg-[#0f341d]/5`}
              >
                <span className="text-base font-bold tracking-wide">{link.name}</span>
                <ChevronRight 
                  size={16} 
                  className={`transition-transform duration-300 group-hover:translate-x-1 opacity-40`} 
                />
              </Link>
            ))}
            <div className="h-px bg-gray-100 my-4" />
            <Link
                to="/cart"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3.5 rounded-xl transition-all duration-300 group text-[#0f341d] hover:bg-[#0f341d]/5`}
              >
                <span className="text-base font-bold tracking-wide">My Cart</span>
                <ShoppingCart size={18} className="opacity-40" />
            </Link>
            <Link
                to="/account"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center justify-between p-3.5 rounded-xl transition-all duration-300 group text-[#0f341d] hover:bg-[#0f341d]/5`}
              >
                <span className="text-base font-bold tracking-wide">My Account</span>
                <User size={18} className="opacity-40" />
            </Link>
          </nav>

          {/* Drawer Action CTAs */}
          <div className="space-y-3.5 mt-auto">
            <a
              href="tel:+919893037937"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#0f341d] text-white font-bold tracking-wider text-sm uppercase shadow-lg shadow-emerald-950/10"
            >
              <Phone size={16} className="text-orange-400" />
              <span>Call: 98930 37937</span>
            </a>
            <a
              href="https://wa.me/919893037937"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#075e54] hover:bg-[#128c7e] text-white font-bold tracking-wider text-sm uppercase shadow-md transition-colors duration-300"
            >
              {/* WhatsApp Minimal Vector asset inline */}
              <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.6.95 3.488 1.451 5.42 1.452 5.434 0 9.852-4.416 9.855-9.85.002-2.633-1.022-5.101-2.884-6.964C17.177 1.83 14.701.803 12.01.803c-5.438 0-9.854 4.417-9.858 9.853-.002 1.948.51 3.85 1.482 5.471L2.65 21.53l5.307-1.393z"/>
              </svg>
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;