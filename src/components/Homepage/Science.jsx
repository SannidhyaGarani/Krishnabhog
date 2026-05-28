import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Sparkles, ShieldCheck, Heart, Timer, Ban, CheckCircle2, ArrowRight } from 'lucide-react';

const features = [
  { 
    icon: <Leaf className="w-5 h-5 text-[#e15a25]" />, 
    title: "Fresh & Hygienic", 
    desc: "Every offering is curated and prepared fresh daily using seasonal harvests." 
  },
  { 
    icon: <Sparkles className="w-5 h-5 text-[#0f341d]" />, 
    title: "Pristine Kitchen", 
    desc: "Our culinary space operates under strict epicurean safety and hygiene protocols." 
  },
  { 
    icon: <ShieldCheck className="w-5 h-5 text-[#e15a25]" />, 
    title: "Premium Ingredients", 
    desc: "Sourced exclusively from quality estates and native organic produce." 
  },
  { 
    icon: <Ban className="w-5 h-5 text-[#0f341d]" />, 
    title: "Pure Gastronomy", 
    desc: "100% natural home cooking with zero artificial preservatives or chemicals." 
  },
  { 
    icon: <Heart className="w-5 h-5 text-[#e15a25] fill-current/10" />, 
    title: "Made With Love", 
    desc: "Every recipe is treated with care, balancing nourishment with home warmth." 
  },
  { 
    icon: <Timer className="w-5 h-5 text-[#0f341d]" />, 
    title: "On Time Delivery", 
    desc: "Flawlessly timed delivery windows ensuring your meals arrive fresh." 
  },
];

const todaysMenu = [
  "Dal Tadka",
  "Mix Veg Sabzi",
  "Steam Rice",
  "2 Hand-Tossed Roti",
  "Artisanal Salad",
  "Sweet (Gulab Jamun)",
];

const WhyChooseUs = () => {
  return (
    <section className="py-12 md:py-16 bg-[#fdf7ef]/30 relative overflow-hidden">
      {/* Decorative ambient backdrops matching CategorySection */}
      <div className="absolute top-1/3 left-[-120px] w-80 h-80 bg-orange-200/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-0 right-[-100px] w-80 h-80 bg-emerald-200/10 rounded-full blur-[90px] pointer-events-none" />
      
      <div className="max-w-[1450px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: FEATURES CONTAINER */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Header synced with CategorySection */}
            <div className="flex flex-col mb-12">
              <div className="flex items-center gap-1.5 text-[#0f341d] font-bold text-xs tracking-[0.15em] uppercase">
                <span>Our Philosophy</span>
                <Leaf className="w-3.5 h-3.5 text-[#e15a25] fill-current" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-black text-[#0f341d] tracking-tight mt-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Why Choose Krishna Bhog?
              </h2>
              <p className="text-gray-500 text-sm md:text-base font-medium mt-2">
                Uncompromising standards of home-style culinary excellence.
              </p>
            </div>

            {/* Premium Icon Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {features.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="flex items-start gap-4 group"
                >
                  {/* Premium Dual-Layer Geometric Badge Wrapper */}
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-[0_4px_20px_rgba(15,52,29,0.02)] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:border-[#0f341d]/10 group-hover:shadow-[0_10px_25px_rgba(15,52,29,0.05)] group-hover:-translate-y-0.5">
                    <div className="w-9 h-9 rounded-lg bg-[#fdf7ef]/60 flex items-center justify-center transition-colors duration-300 group-hover:bg-[#fdf7ef]">
                      {item.icon}
                    </div>
                  </div>
                  
                  {/* Feature Text Info block */}
                  <div className="flex flex-col pt-1">
                    <h4 className="text-sm font-bold text-[#0f341d] tracking-wide transition-colors duration-300 group-hover:text-[#e15a25]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed mt-1">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: INTEGRATED TODAY'S MENU CARD PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 w-full"
          >
            {/* Elegant Golden Cream Background Panel Frame */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-[0_20px_50px_rgba(15,52,29,0.03)] relative overflow-hidden flex flex-col justify-between min-h-[360px] group hover:shadow-[0_25px_60px_rgba(15,52,29,0.06)] transition-all duration-500">
              
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start relative z-10">
                {/* Menu Check List Stack */}
                <div className="sm:col-span-7 flex flex-col">
                  <div className="flex items-center gap-1.5 text-[#0f341d] font-black text-xs tracking-wider uppercase mb-5">
                    <h3>Today's Menu</h3>
                    <span className="text-[10px] text-[#e15a25]">✨</span>
                  </div>

                  <ul className="space-y-3.5">
                    {todaysMenu.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 fill-emerald-700/5 flex-shrink-0" />
                        <span className="text-sm font-bold text-[#0f341d]/90 tracking-wide">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Thali Plate Display Frame */}
                <div className="sm:col-span-5 flex justify-center items-center pt-2 sm:pt-4">
                  <div className="relative rounded-xl overflow-hidden bg-gray-50 p-1 border border-gray-100 shadow-md shadow-emerald-950/5 transform rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    <img 
                      src="https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&q=80&w=400"
                      alt="Fresh daily catering thali delivery box"
                      className="w-full h-auto object-cover rounded-lg aspect-[11/10]"
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Full Action Trigger Row */}
              <div className="pt-8 relative z-10">
                <a
                  href="/shop"
                  className="w-full inline-flex items-center justify-between bg-[#0f341d] hover:bg-[#e15a25] text-white font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-xl shadow-sm transition-all duration-300 group/btn"
                >
                  <span className="pl-1">View Full Menu</span>
                  <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;