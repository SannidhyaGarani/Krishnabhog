import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Leaf, ChevronRight, Filter } from 'lucide-react';
import { getProducts } from '../services/productService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/useAuth';
import { db } from '../components/Firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { toast } from 'react-hot-toast';

const MenuPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  const addToCart = async (product, e) => {
    e.stopPropagation();
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const itemRef = doc(db, "users", user.uid, "cart", product.id);
      const snap = await getDoc(itemRef);
      const existingQty = snap.exists() ? snap.data().quantity || 1 : 0;
      
      await setDoc(itemRef, {
        name: product.name,
        price: product.price,
        image: product.imageUrl,
        imageUrl: product.imageUrl,
        addedAt: new Date().toISOString(),
        quantity: existingQty + 1,
        productId: product.id
      });
      
      toast.success("Added to Tiffin Box!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add to cart");
    }
  };

  useEffect(() => {
    const unsubscribe = getProducts((data) => {
      setProducts(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const availableProducts = products.filter(p => p.available !== false);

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
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-[#0F5E2F] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-600">Loading menu...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {availableProducts.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer"
                onClick={() => navigate(`/product/${item.id}`)}
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase text-[#0f341d]">
                    {item.category}
                  </div>
                </div>
                
                <div className="px-1">
                  <h3 className="text-xl font-bold text-[#0f341d] mb-1">{item.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-[#e15a25]">₹{item.price}</span>
                    <button 
                      onClick={(e) => addToCart(item, e)}
                      className="w-10 h-10 rounded-full bg-[#0f341d] text-white flex items-center justify-center hover:bg-[#e15a25] transition-colors"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
            {availableProducts.length === 0 && (
              <div className="col-span-full text-center py-20">
                <p className="text-6xl mb-4">🍛</p>
                <h3 className="text-xl font-semibold text-[#0f341d] mb-2">No items available</h3>
                <p className="text-slate-500">Check back soon!</p>
              </div>
            )}
          </div>
        )}

        {/* PROMO BANNER SECTION */}
        <div className="mt-20 bg-[#0a2314] rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-white">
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