import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingCart, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const thalis = [
  {
    name: "Basic Home Thali",
    price: 120,
    desc: "Dal, 2 Roti, Mix Sabzi, Rice, Salad, Sweet",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=500",
  },
  {
    name: "Premium Thali",
    price: 199,
    desc: "Dal, 2 Roti, 2 Sabzi, Rice, Salad, Sweet",
    image: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&q=80&w=500",
  },
  {
    name: "Student Meal Pack",
    price: 110,
    desc: "Filling & healthy meal perfect for students",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=500",
  },
  {
    name: "Family Meal Pack",
    price: 300,
    desc: "Best for family – Full meal pack",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&q=80&w=500",
  },
];

const CategorySection = () => {
  return (
    <section className="py-10 md:py-16 bg-[#fdf7ef]/40 relative overflow-hidden">
      
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/4 left-[-100px] w-72 h-72 bg-orange-200/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-100px] w-72 h-72 bg-emerald-200/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="max-w-[1450px] mx-auto">
        
        {/* PREMIUM UPPER HEADER (Perfectly matched to image_aec428.png) */}
        <div className="px-6 lg:px-10 flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-10 gap-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 text-[#0f341d] font-bold text-xs tracking-[0.15em] uppercase">
              <span>Popular Thalis</span>
              <Leaf className="w-3.5 h-3.5 text-[#e15a25] fill-current" />
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-black text-[#0f341d] tracking-tight mt-2.5 flex items-center gap-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Our Most Loved Thalis
              <span className="text-2xl text-[#e15a25] inline-block transform rotate-12">🌿</span>
            </h2>
            
            <p className="text-gray-500 text-sm md:text-base font-medium mt-2">
              Balanced meals for every need, made with love.
            </p>
          </div>

          {/* Top-Right Desktop View All Navigation Trigger */}
          <Link 
            to="/shop" 
            className="inline-flex items-center gap-2 text-[#0f341d] font-bold text-sm tracking-wide hover:text-[#e15a25] transition-colors duration-300 group self-start sm:self-end pb-1"
          >
            <span>View All Thalis</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300 text-[#0f341d] group-hover:text-[#e15a25]" />
          </Link>
        </div>

        {/* ROW GRID CONTAINER (5-Column Layout Layout Matching the Ad Visuals) */}
        <div 
          className="flex overflow-x-auto pb-6 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-5 gap-5 lg:gap-6 snap-x snap-mandatory scrollbar-hide px-6 lg:px-10"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {thalis.map((thali, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="min-w-[280px] sm:min-w-[300px] lg:min-w-0 snap-center bg-white rounded-2xl border border-gray-100 p-3.5 flex flex-col justify-between group hover:shadow-[0_15px_35px_rgba(15,52,29,0.06)] hover:-translate-y-1.5 transition-all duration-500"
            >
              <div>
                {/* Crop-Perfect Aspect Frame */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-50">
                  <img
                    src={thali.image}
                    alt={thali.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Info Text Area Container */}
                <div className="pt-4 px-1">
                  <h3 className="text-base sm:text-lg font-bold text-[#0f341d] tracking-tight group-hover:text-[#e15a25] transition-colors duration-300">
                    {thali.name}
                  </h3>
                  
                  <p className="text-xl font-black text-[#e15a25] mt-1.5">
                    ₹{thali.price}
                  </p>
                  
                  <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed mt-2 min-h-[40px]">
                    {thali.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Right Aligned Floating Shopping Cart Trigger */}
              <div className="flex justify-end pt-3 px-1">
                <button className="w-9 h-9 rounded-full bg-[#0f341d] hover:bg-[#e15a25] text-white flex items-center justify-center shadow-sm hover:shadow transition-all duration-300 transform active:scale-95">
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}

          {/* SPECIAL RICH BRAND CTA CARD (5th Column Item matching image_aec428.png) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="min-w-[280px] sm:min-w-[300px] lg:min-w-0 snap-center bg-[#0a2314] rounded-2xl p-6 text-white relative overflow-hidden flex flex-col justify-between min-h-[380px] shadow-lg shadow-emerald-950/10 mb-2 lg:mb-0"
          >
            {/* Visual Peacock/Decorative Accents Context Overlay Area */}
            <div className="absolute top-4 right-4 text-3xl opacity-20 pointer-events-none select-none">🪶</div>
            <div className="absolute bottom-20 left-2 text-xl opacity-20 pointer-events-none select-none">✨</div>

            {/* Upper Context Typography Block */}
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Packed with <br />
                <span className="text-[#fbc11a]">Love,</span> <br />
                Served with <br />
                <span>Care</span>
                <span className="inline-block text-xs text-red-400 ml-1.5 animate-pulse">❤️</span>
              </h3>
            </div>

            {/* Mini Centered Transparent Mockup Box Platter Frame */}
            <div className="relative my-auto py-2 flex justify-center items-center">
              <img 
                src="https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&q=80&w=350"
                alt="Delivery Package Platter Presentation"
                className="w-[85%] h-auto rounded-xl object-cover shadow-2xl border border-white/10 mix-blend-lighten drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
              />
            </div>

            {/* Bottom Inverted Full Button Action Block */}
            <div className="relative z-10 pt-2">
              <a
                href="https://wa.me/919893037937"
                className="w-full inline-flex items-center justify-center text-center bg-[#e15a25] hover:bg-[#c94d1e] text-white font-bold text-sm uppercase tracking-wider py-3 px-5 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Order Now
              </a>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Global CSS Inject to Keep Component Completely Standalone and Strip Scrollbars */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
};

export default CategorySection;