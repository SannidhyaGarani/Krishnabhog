import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Instagram, 
  Facebook, 
  Youtube, 
  ArrowUpRight,
  Leaf
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu Reserve', path: '/shop' },
    { name: 'Culinary Journal', path: '/blog' },
    { name: 'Our Heritage', path: '/about' },
    { name: 'Visual Gallery', path: '/about' },
    { name: 'Contact Concierge', path: '/contact' },
  ];

  const services = [
    { name: 'Packed Bento Thali', path: '/shop' },
    { name: 'Daily Bespoke Meals', path: '/shop' },
    { name: 'Student Nutrition Packs', path: '/shop' },
    { name: 'Family Table Banquets', path: '/shop' },
    { name: 'White-Glove Delivery', path: '/shop' },
  ];

  const socials = [
    { icon: <MessageSquare className="w-4 h-4" />, href: "https://wa.me/919893037937" },
    { icon: <Instagram className="w-4 h-4" />, href: "#" },
    { icon: <Facebook className="w-4 h-4" />, href: "#" },
    { icon: <Youtube className="w-4 h-4" />, href: "#" },
  ];

  return (
    <footer className="bg-[#05140b] text-white relative overflow-hidden border-t border-white/[0.03]">
      {/* Structural Minimalist Accent Line */}
      <div className="h-[2px] bg-gradient-to-r from-[#0f341d] via-[#e15a25] to-[#0f341d] opacity-80" />

      {/* Luxury Ambience Radial Orbs */}
      <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-[#0f341d]/15 rounded-full blur-[140px] pointer-events-none select-none" />
      <div className="absolute top-0 right-[-5%] w-[400px] h-[400px] bg-[#e15a25]/5 rounded-full blur-[120px] pointer-events-none select-none" />

      <div className="max-w-[1450px] mx-auto px-6 md:px-10 lg:px-12 pt-20 pb-8 relative z-10">
        
        {/* MAIN COMPOSITION GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12 lg:gap-y-0 mb-16">
          
          {/* COLUMN 1: THE BRAND CREST & MANIFESTO */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-start pr-0 lg:pr-8">
            <Link to="/" className="flex items-center gap-3.5 group">
              <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:border-[#e15a25]/40 group-hover:bg-white/[0.05]">
                <Leaf className="w-5 h-5 text-[#e15a25] fill-[#e15a25]/10 transform -rotate-12 group-hover:rotate-0 transition-transform duration-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wide text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Krishna <span className="text-[#e15a25] italic font-serif font-normal">Bhog</span>
                </span>
                <span className="text-[10px] text-white/40 font-semibold tracking-[0.18em] uppercase mt-0.5">
                  Ghar Jaisa, Dil Se Banaya
                </span>
              </div>
            </Link>
            
            <p className="text-white/50 text-[13px] font-medium leading-relaxed max-w-sm">
              Crafting premium, fresh, and deeply nourishing culinary experiences. We honor the heritage of authentic home cooking, delivered flawlessly to your urban routine.
            </p>

            {/* Premium Social Roundels */}
            <div className="flex items-center gap-2.5 pt-2">
              {socials.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-[#0f341d] hover:border-[#0f341d] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: QUICK NAVIGATION MATRIX */}
          <div className="lg:col-span-2 flex flex-col justify-start lg:pl-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#e15a25] mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-white/50 hover:text-white transition-colors duration-300 text-[13px] font-medium flex items-center gap-1 group"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      {link.name}
                    </span>
                    <ArrowUpRight className="w-3 h-3 text-[#e15a25] opacity-0 -translate-y-0.5 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICES CATEGORIES */}
          <div className="lg:col-span-2 flex flex-col justify-start">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#e15a25] mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-white/50 hover:text-white transition-colors duration-300 text-[13px] font-medium flex items-center gap-1 group"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: CONCIERGE & OPERATIONS (Extremely clean layout) */}
          <div className="lg:col-span-4 flex flex-col justify-start bg-white/[0.01] border border-white/[0.03] rounded-2xl p-6 relative">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#e15a25] mb-5">
              Contact Concierge
            </h4>
            <ul className="space-y-4">
              {/* Location Row */}
              <li className="flex items-start gap-3 text-white/60 text-[13px] font-medium">
                <MapPin size={15} className="text-[#e15a25] mt-0.5 flex-shrink-0" />
                <span className="leading-snug">Rajwada Hanuman Road, Indore, MP</span>
              </li>
              
              {/* Communication Stack Links */}
              <li className="flex items-center gap-3 text-white/60 text-[13px] font-medium border-t border-white/5 pt-3.5">
                <Phone size={14} className="text-[#e15a25] flex-shrink-0" />
                <a href="tel:+919893037937" className="hover:text-white transition-colors duration-300 tracking-wide">
                  +91 98930 37937
                </a>
              </li>
              
              <li className="flex items-center gap-3 text-white/60 text-[13px] font-medium">
                <MessageSquare size={14} className="text-emerald-500 flex-shrink-0" />
                <a 
                  href="https://wa.me/919893037937" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors duration-300"
                >
                  Instant WhatsApp Concierge
                </a>
              </li>
              
              {/* Operational Timing Frame */}
              <li className="flex items-start gap-3 text-white/40 text-[12px] font-medium bg-white/[0.01] border border-white/5 rounded-xl p-3 mt-1.5">
                <Clock size={14} className="text-[#e15a25] mt-0.5 flex-shrink-0" />
                <div className="flex flex-col gap-1 font-mono tracking-wide">
                  <div className="flex justify-between gap-4">
                    <span>LUNCH:</span>
                    <span className="text-white/70">12:00 PM – 03:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>DINNER:</span>
                    <span className="text-white/70">07:00 PM – 10:00 PM</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* COMPACT BASE INSIGNIA BAR */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-4 text-white/30 text-[11px] font-semibold tracking-wider uppercase">
          <p className="text-center sm:text-left">
            © {currentYear} Krishna Bhog. All Rights Reserved.
          </p>
          <p className="flex items-center gap-1 text-center sm:text-right">
            <span>Made with precision in Indore</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;