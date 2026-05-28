import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, ArrowRight, MessageSquare, CheckCircle } from 'lucide-react';

const PromoBanner = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-10 md:py-14 bg-white relative">
      <div className="max-w-[1450px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#0f341d] text-white p-8 md:p-14 lg:p-16 shadow-[0_30px_60px_rgba(15,52,29,0.1)]"
        >
          {/* Editorial Background Geometry Layers */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(225,90,37,0.08),transparent_50%)] pointer-events-none" />
          <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-white/[0.01] border border-white/[0.03] rounded-full -translate-y-1/2 pointer-events-none" />
          
          <div className="absolute bottom-6 right-10 text-[110px] font-black text-white/[0.01] pointer-events-none select-none tracking-tight italic uppercase">
            Bhog
          </div>

          {/* Main Grid Content Area */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* LEFT SIDE: EDITORIAL HEADING & CONCIERGE LINK */}
            <div className="lg:col-span-6 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 backdrop-blur-md px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 bg-[#e15a25] rounded-full animate-pulse" />
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/80">Premium Kitchen Service</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight leading-[1.15]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Healthy Food, <br className="hidden md:inline" />
                <span className="italic text-[#fdf7ef] font-bold">Elevated Mood.</span>
              </h2>

              <p className="text-white/70 text-sm md:text-base max-w-md font-medium leading-relaxed">
                Experience meticulous daily catering delivered straight from our culinary estate to your dining space.
              </p>

              {/* Minimal Meta Tags */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 justify-center md:justify-start pt-2 text-white/60 text-xs font-semibold tracking-wider uppercase">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 bg-[#e15a25] rounded-full" />
                  <span>Harvest Fresh</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 bg-[#e15a25] rounded-full" />
                  <span>On Schedule</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 bg-[#e15a25] rounded-full" />
                  <span>Zero Chemicals</span>
                </div>
              </div>

              {/* Concierge Communication Row */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center md:justify-start border-t border-white/5 mt-4">
                <a
                  href="https://wa.me/919893037937"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#e15a25] hover:bg-[#cbf43a] hover:text-[#0f341d] text-white font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-xl transition-all duration-300 shadow-md shadow-black/10"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Order on WhatsApp</span>
                </a>

                <a 
                  href="tel:+919893037937" 
                  className="inline-flex items-center gap-2 text-white font-bold text-base tracking-wide hover:text-[#e15a25] transition-colors duration-300"
                >
                  <Phone className="w-4 h-4 text-[#e15a25]" />
                  <span>+91 98930 37937</span>
                </a>
              </div>
            </div>

            {/* RIGHT SIDE: INTEGRATED LUXURY NEWSLETTER HUB */}
            <div className="lg:col-span-6 w-full lg:pl-6">
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 relative">
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-[#e15a25] mb-2">
                    <Mail className="w-4 h-4" />
                    <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#e15a25]">Reserve List</span>
                  </div>
                  <h3 className="text-xl font-medium tracking-wide text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    Subscribe For Weekly Menus
                  </h3>
                  <p className="text-white/50 text-xs mt-1 font-medium">
                    Receive custom recipes, dynamic seasonal changes, and rare flavor pairings.
                  </p>
                </div>

                {!subscribed ? (
                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your refined email address"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-4 pr-12 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#e15a25] focus:bg-white/[0.06] transition-all duration-300 font-medium"
                      />
                      <button
                        type="submit"
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#e15a25] hover:text-white text-white/70 transition-all duration-300"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-[10px] text-white/30 block font-medium pl-1">
                      * We respect your privacy. Opt-out at any time effortlessly.
                    </span>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 bg-white/5 border border-emerald-500/30 rounded-xl p-4 text-emerald-400"
                  >
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold uppercase tracking-wider text-white">Subscription Verified</span>
                      <span className="text-[11px] text-white/60 font-medium mt-0.5">Welcome to our exclusive inner circle.</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;