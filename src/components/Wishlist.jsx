import React, { useEffect, useState } from "react";
import { useAuth } from "./useAuth";
import { db } from "./Firebase";
import { collection, getDocs, doc, deleteDoc, setDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Trash2, ShoppingCart, ArrowLeft, Star, Leaf, Utensils } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Wishlist = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const snap = await getDocs(collection(db, "users", user.uid, "wishlist"));
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setItems(list);
      } catch (error) {
        console.error("Error loading wishlist:", error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const removeItem = async (id) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, "users", user.uid, "wishlist", id));
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const moveToCart = async (item) => {
    if (!user) return;
    try {
      const cartRef = doc(db, "users", user.uid, "cart", item.id);
      await setDoc(cartRef, {
        ...item,
        addedAt: new Date().toISOString()
      });
      await removeItem(item.id);
      // Premium toast could be used here
    } catch (error) {
      console.error("Error moving to cart:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="rounded-full h-12 w-12 border-t-2 border-b-2 border-[#e15a25]"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-[0_20px_60px_rgba(15,52,29,0.04)] max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-[#fdf7ef] rounded-3xl flex items-center justify-center mx-auto mb-8 text-[#0f341d]/20">
            <Heart size={40} className="text-[#e15a25]" />
          </div>
          <h2 className="text-2xl font-black text-[#0f341d] mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Your Favorites</h2>
          <p className="text-gray-500 font-medium mb-8 leading-relaxed">
            Sign in to access your curated selection of saved meals and traditional thalis.
          </p>
          <Link 
            to="/login" 
            className="block w-full py-4 bg-[#0f341d] text-white rounded-2xl font-black hover:bg-[#e15a25] transition-all transform hover:-translate-y-1 shadow-lg shadow-[#0f341d]/10"
          >
            Sign In to Wishlist
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf7ef] pt-24 pb-20 px-6 overflow-hidden">
      <div className="max-w-[1450px] mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div className="space-y-4">
            <Link to="/shop" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-[#e15a25] transition-colors">
              <ArrowLeft size={14} />
              Return to Menu
            </Link>
            <h1 className="text-6xl md:text-[80px] font-black text-[#0f341d] tracking-tighter leading-none" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Saved <span className="text-[#e15a25]">Specials</span>
            </h1>
            <p className="text-lg text-gray-500 font-medium max-w-md">
              A collection of your favorite traditional delights, ready for your next feast.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white px-8 py-5 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-[#0f341d]/5 rounded-2xl flex items-center justify-center text-[#e15a25]">
              <Heart size={24} fill="currentColor" />
            </div>
            <div>
              <p className="text-3xl font-black text-[#0f341d] leading-none">{items.length}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">Saved Meals</p>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {items.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative bg-white rounded-[40px] p-6 transition-all duration-500 hover:shadow-[0_30px_100px_rgba(15,52,29,0.06)] border border-gray-100"
                >
                  <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden bg-[#fdf7ef]/40 mb-8">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f341d]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 shadow-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="space-y-4 px-2">
                    <div className="flex items-center gap-1.5 text-[#fbc11a]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={10} fill="currentColor" />
                      ))}
                    </div>
                    
                    <h3 className="text-xl font-black text-[#0f341d] leading-tight group-hover:text-[#e15a25] transition-colors truncate">
                      {item.name}
                    </h3>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <p className="text-2xl font-black text-[#0f341d]">
                        ₹{item.price}
                      </p>
                      <button 
                        onClick={() => moveToCart(item)}
                        className="flex items-center gap-2 bg-[#0f341d] text-white px-6 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#e15a25] transition-all transform active:scale-95 shadow-lg shadow-[#0f341d]/10"
                      >
                        <ShoppingCart size={14} />
                        Add to Tray
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-[60px] border-2 border-dashed border-gray-100 p-20 text-center"
            >
              <div className="w-24 h-24 bg-[#fdf7ef] rounded-full flex items-center justify-center mx-auto mb-8 text-[#0f341d]/5">
                <Utensils size={48} className="text-gray-200" />
              </div>
              <h3 className="text-3xl font-black text-[#0f341d] mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Your collection is empty</h3>
              <p className="text-gray-400 font-bold max-w-sm mx-auto mb-12 italic">
                Explore our daily menu and save the meals you love for your upcoming celebrations.
              </p>
              <Link 
                to="/shop" 
                className="inline-flex items-center gap-4 bg-[#0f341d] text-white px-12 py-5 rounded-[24px] font-black hover:bg-[#e15a25] transition-all shadow-xl shadow-[#0f341d]/10 uppercase tracking-widest text-[11px]"
              >
                Discover Daily Menu
                <ArrowLeft size={18} className="rotate-180" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Wishlist;
