import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { db } from "../components/Firebase";
import { doc, getDoc, setDoc, getDocs, collection } from "firebase/firestore";
import { useAuth } from "../components/useAuth";
import { Star, ShieldCheck, Truck, Clock, Heart, ShoppingBag, ArrowLeft, Share2, Info, Leaf, Sparkles, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const load = async () => {
      const ref = doc(db, "products", id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setProduct({ id: snap.id, ...snap.data() });
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const addToCollection = async (collectionName) => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!product) return;

    try {
      const itemRef = doc(db, "users", user.uid, collectionName, product.id);
      // Check if item already exists
      const snap = await getDoc(itemRef);
      const existingQty = snap.exists() ? snap.data().quantity || 1 : 0;
      
      await setDoc(itemRef, {
        name: product.name,
        price: product.price,
        image: product.imageUrl || product.image || product.images?.[0] || "",
        imageUrl: product.imageUrl || product.image || product.images?.[0] || "",
        addedAt: new Date().toISOString(),
        quantity: existingQty + quantity,
        productId: product.id
      });
      
      toast.success(`Added to ${collectionName === "cart" ? "Tiffin Box" : "Wishlist"}!`);
    } catch (error) {
      console.error(`Error adding to ${collectionName}:`, error);
      toast.error(`Failed to add to ${collectionName}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex flex-col items-center justify-center gap-4">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#0f341d]/10 border-t-[#e15a25] rounded-full" 
        />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0f341d]/40">Gathering fresh ingredients...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex flex-col items-center justify-center gap-6">
        <p className="text-xl font-black text-[#0f341d]">Product disappeared into thin air.</p>
        <button onClick={() => navigate('/shop')} className="px-8 py-3 rounded-2xl bg-[#0f341d] text-white font-black text-xs uppercase tracking-widest hover:bg-[#e15a25] transition-colors shadow-lg shadow-[#0f341d]/10">
          Return to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf7ef] pt-12 pb-20 overflow-hidden">
      <div className="max-w-[1450px] mx-auto px-6 md:px-12">
        {/* Navigation Row */}
        <div className="flex items-center justify-between mb-12">
          <motion.button 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.25em] text-gray-400 hover:text-[#e15a25] transition-colors"
          >
            <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover:border-[#e15a25]/20 transition-all bg-white shadow-sm">
              <ArrowLeft size={14} />
            </div>
            Back to Menu
          </motion.button>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#e15a25] hover:border-[#e15a25]/20 transition-all bg-white shadow-sm">
              <Share2 size={16} />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">
          {/* Left: Product Visuals */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="relative aspect-[4/5] bg-white rounded-[48px] overflow-hidden border border-gray-100 group shadow-[0_30px_100px_rgba(15,52,29,0.04)]">
              <img
                src={product.imageUrl || product.image || ""}
                alt={product.name}
                className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-8 left-8">
                <span className="px-4 py-2 rounded-2xl bg-[#0f341d] text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-lg border border-white/10 flex items-center gap-2">
                  <Leaf size={12} className="text-[#fbc11a]" />
                  {product.category || 'Specialty'}
                </span>
              </div>
            </div>
            
            {/* Trust Points */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: <Sparkles size={20} />, text: 'Fresh Ingredients' },
                { icon: <Clock size={20} />, text: 'On Time Delivery' },
                { icon: <ShieldCheck size={20} />, text: 'Hygienic Prep' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 rounded-[32px] bg-white border border-gray-50 space-y-3 shadow-[0_10px_30px_rgba(15,52,29,0.02)] hover:border-[#e15a25]/20 transition-all">
                  <div className="text-[#e15a25]">{item.icon}</div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-[#0f341d]/60 leading-tight">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Product Details */}
          <div className="space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < 4 ? "#fbc11a" : "none"} className={i < 4 ? "text-[#fbc11a]" : "text-gray-200"} />
                  ))}
                </div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">(4.9 Star Rating)</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black text-[#0f341d] leading-[0.95] tracking-tighter" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {product.name}
              </h1>
              
              <div className="flex items-center gap-6">
                <span className="text-4xl font-black text-[#e15a25]">
                  ₹{product.price}
                </span>
                <div className="px-4 py-2 rounded-xl bg-green-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full animate-pulse" />
                  Available Now
                </div>
              </div>
            </motion.div>

            {/* Controls */}
            <div className="space-y-6 pt-10 border-t border-gray-100">
              <div className="flex items-center gap-12">
                <div className="space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Order Quantity</p>
                  <div className="flex items-center bg-white rounded-2xl p-1 border border-gray-100 shadow-sm">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 flex items-center justify-center font-black text-[#0f341d] hover:text-[#e15a25] transition-colors"
                    >-</button>
                    <span className="w-14 text-center font-black text-[#0f341d] text-lg">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 flex items-center justify-center font-black text-[#0f341d] hover:text-[#e15a25] transition-colors"
                    >+</button>
                  </div>
                </div>
                
                <div className="flex-1 space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Meal Standard</p>
                  <div className="flex gap-2">
                    {['Regular', 'Large'].map((size) => (
                      <button key={size} className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${size === 'Regular' ? 'bg-[#0f341d] text-white shadow-lg shadow-[#0f341d]/10' : 'bg-white text-[#0f341d] border border-gray-100 hover:bg-[#0f341d]/5'}`}>
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => addToCollection("cart")}
                  className="flex-1 h-16 rounded-[28px] bg-[#0f341d] text-white font-black text-xs uppercase tracking-[0.25em] shadow-2xl shadow-[#0f341d]/10 hover:bg-[#e15a25] transition-all transform active:scale-95 flex items-center justify-center gap-3"
                >
                  <ShoppingBag size={18} />
                  Add to Tiffin Box
                </button>
                <button
                  onClick={() => addToCollection("wishlist")}
                  className="w-16 h-16 rounded-[28px] bg-white border border-gray-100 flex items-center justify-center text-[#0f341d] hover:text-[#e15a25] hover:border-[#e15a25] transition-all shadow-sm group"
                >
                  <Heart size={20} className="group-hover:fill-[#e15a25] transition-all" />
                </button>
              </div>
            </div>

            {/* Information Tabs */}
            <div className="space-y-6 pt-10 border-t border-gray-100">
              <div className="flex gap-10 border-b border-gray-100 pb-4 overflow-x-auto scrollbar-hide">
                {['description', 'ingredients', 'nutritional'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-[10px] font-black uppercase tracking-[0.25em] transition-all relative pb-4 whitespace-nowrap ${activeTab === tab ? 'text-[#0f341d]' : 'text-gray-400 hover:text-[#0f341d]/60'}`}
                  >
                    {tab}
                    {activeTab === tab && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-[#e15a25] rounded-full" />}
                  </button>
                ))}
              </div>
              
              <div className="min-h-[120px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'description' && (
                    <motion.p 
                      key="desc"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-base leading-relaxed text-gray-500 font-medium"
                    >
                      {product.description || "A masterfully crafted meal that balances traditional spices with modern health standards. Cooked fresh daily, this specialty provides a wholesome experience reminiscent of home kitchen warmth."}
                    </motion.p>
                  )}
                  {activeTab === 'ingredients' && (
                    <motion.div 
                      key="ing"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <p className="text-[10px] font-black uppercase tracking-widest text-[#e15a25]">Premium Selection</p>
                      <p className="text-base leading-relaxed text-gray-500 font-medium">
                        Organic Whole Wheat, Sourced Basmati Rice, Local Farm-Fresh Vegetables, Hand-Ground Traditional Spices, Cold-Pressed Oils, Purified Water.
                      </p>
                    </motion.div>
                  )}
                  {activeTab === 'nutritional' && (
                    <motion.div 
                      key="nut"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-2 gap-4"
                    >
                      {[
                        { label: 'Energy', val: '450 kcal' },
                        { label: 'Protein', val: '18g' },
                        { label: 'Carbs', val: '55g' },
                        { label: 'Fats', val: '12g' }
                      ].map((stat, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-[#fdf7ef] border border-gray-100">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                          <p className="text-lg font-black text-[#0f341d]">{stat.val}</p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Extra Info Box */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="p-6 rounded-[32px] bg-white border border-gray-100 flex gap-4 shadow-[0_10px_30px_rgba(15,52,29,0.02)]"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#fdf7ef] border border-gray-50 flex items-center justify-center text-[#e15a25] flex-shrink-0">
                <Utensils size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-[#0f341d]">Our Secret</p>
                <p className="text-xs text-gray-500 font-medium leading-relaxed mt-1">Combine this with our Daily Chhaas for a complete authentic experience. Perfect for a hearty lunch or light dinner.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
