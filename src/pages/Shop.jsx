import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Leaf, ChevronRight, Filter } from 'lucide-react';

const menuData = [
  { category: "Thali", name: "Royal Shahi Thali", price: 399, desc: "Dal, 2 Roti, Mix Sabzi, Rice, Salad, Sweet", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=500" },
  { category: "Thali", name: "Basic Home Thali", price: 120, desc: "Dal, 2 Roti, Mix Sabzi, Rice, Salad, Sweet", image: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&q=80&w=500" },
  { category: "Meals", name: "Student Nutri-Pack", price: 110, desc: "Filling & healthy meal for daily performance", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=500" },
  { category: "Family", name: "Family Banquet Box", price: 749, desc: "Full meal pack for communal dining", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&q=80&w=500" },
  { category: "Meals", name: "Executive Meal Box", price: 299, desc: "Sophisticated portions for professionals", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500" },
  { category: "Sides", name: "Artisanal Dal-Bati", price: 189, desc: "Authentic regional slow-cooked flavors", image: "https://images.unsplash.com/photo-1606491956689-2ea84a880ce4?auto=format&fit=crop&q=80&w=500" },
];

const MenuPage = () => {
  return (
    <div className="min-h-screen bg-[#fdf7ef] pt-24 pb-20">
      <div className="max-w-[1450px] mx-auto px-6 lg:px-10">
        
        {/* PAGE HEADER */}
        <div className="mb-16">
          <div className="flex items-center gap-2 text-[#e15a25] font-bold text-xs tracking-[0.2em] uppercase mb-4">
            <Leaf className="w-4 h-4" /> The Culinary Collection
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-[#0f341d] tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Handcrafted Daily Reserve
          </h1>
        </div>

        {/* FILTERS */}
        <div className="flex items-center gap-4 mb-10 overflow-x-auto pb-2 scrollbar-hide">
          {['All Items', 'Thalis', 'Family Packs', 'Bento Meals'].map((filter, i) => (
            <button key={i} className={`px-6 py-2 rounded-full border text-sm font-bold transition-all ${i === 0 ? 'bg-[#0f341d] text-white border-[#0f341d]' : 'bg-white text-[#0f341d] border-gray-200 hover:border-[#e15a25]'}`}>
              {filter}
            </button>
          ))}
        </div>

        {/* MENU GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {menuData.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase text-[#0f341d]">
                  {item.category}
                </div>
              </div>
              
              <div className="px-1">
                <h3 className="text-xl font-bold text-[#0f341d] mb-1">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-4 h-10">{item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-[#e15a25]">₹{item.price}</span>
                  <button className="w-10 h-10 rounded-full bg-[#0f341d] text-white flex items-center justify-center hover:bg-[#e15a25] transition-colors">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* PROMO BANNER SECTION */}
        <div className="mt-20 bg-[#0f341d] rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-white">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Still Hungry?</h2>
            <p className="text-white/60 mb-8">Customize your meal or enquire about bulk catering for events. Our concierge is ready to assist.</p>
            <a href="https://wa.me/919893037937" className="inline-flex items-center gap-2 bg-[#e15a25] px-8 py-4 rounded-xl font-bold hover:bg-[#c94d1e] transition-all">
              Chat with Concierge <ChevronRight className="w-4 h-4" />
            </a>
          </div>
          <div className="text-[120px]">🍲</div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;