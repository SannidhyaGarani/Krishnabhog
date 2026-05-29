import React, { useEffect, useState } from 'react';
import { useAuth } from '../components/useAuth';
import { db } from '../components/Firebase';
import { collection, getDocs, doc, deleteDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowLeft, ShieldCheck, Truck, Clock, Leaf, ShoppingCart, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

const Cart = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    const unsub = onSnapshot(collection(db, "users", user.uid, "cart"), (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setItems(list);
      setLoading(false);
    }, (error) => {
      console.error("Error loading cart:", error);
      setLoading(false);
    });
    return unsub;
  }, [user]);

  const removeItem = async (id) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, "users", user.uid, "cart", id));
      toast.success("Item removed");
    } catch (error) {
      console.error("Error removing item:", error);
      toast.error("Failed to remove item");
    }
  };

  const updateQuantity = async (id, newQty) => {
    if (!user || newQty < 1) return;
    try {
      const item = items.find(i => i.id === id);
      if (!item) return;
      await setDoc(doc(db, "users", user.uid, "cart", id), {
        ...item,
        quantity: newQty
      });
    } catch (error) {
      console.error("Error updating quantity:", error);
      toast.error("Failed to update quantity");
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
          <div className="w-20 h-20 bg-[#fdf7ef] border border-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-8 text-[#0f341d]/20">
            <ShoppingBag size={40} />
          </div>
          <h2 className="text-2xl font-black text-[#0f341d] mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>Your Feast Awaits</h2>
          <p className="text-gray-500 font-medium mb-8 leading-relaxed">
            Sign in to view your selected meals and proceed to a seamless delivery checkout.
          </p>
          <Link 
            to="/login" 
            className="block w-full py-4 bg-[#0f341d] text-white rounded-2xl font-black hover:bg-[#e15a25] transition-all transform hover:-translate-y-1 shadow-lg shadow-[#0f341d]/10"
          >
            Sign In to View Cart
          </Link>
        </motion.div>
      </div>
    );
  }

  const total = items.reduce((sum, i) => sum + (Number(i.price) || 0) * (i.quantity || 1), 0);

  return (
    <div className="min-h-screen bg-[#fdf7ef] pt-24 pb-20 px-6 overflow-hidden">
      <div className="max-w-[1450px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Main Cart Area */}
          <div className="flex-1">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-12"
            >
              <Link to="/shop" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-[#e15a25] transition-colors mb-8">
                <ArrowLeft size={14} />
                Explore More Meals
              </Link>
              <h1 className="text-6xl md:text-8xl font-black text-[#0f341d] tracking-tighter leading-none mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                My <span className="text-[#e15a25]">Order</span>
              </h1>
              <p className="text-[#0f341d]/60 font-bold tracking-widest uppercase text-xs">You have {items.length} delicious specialties in your tray.</p>
            </motion.div>

            <div className="space-y-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="group relative bg-white rounded-[32px] p-6 flex flex-col sm:flex-row items-center gap-8 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(15,52,29,0.05)] border border-gray-100"
                  >
                    <div className="w-32 h-32 rounded-2xl overflow-hidden bg-[#fdf7ef] border border-gray-100 flex-shrink-0">
                      <img src={item.imageUrl || item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-xl font-black text-[#0f341d] mb-1">{item.name}</h3>
                      <div className="flex items-center justify-center sm:justify-start gap-2 text-[10px] font-black uppercase tracking-wider text-[#e15a25]">
                        <Leaf size={12} />
                        <span>Freshly Prepared</span>
                      </div>
                      <div className="mt-4 flex items-center justify-center sm:justify-start gap-4">
                        <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center font-bold">{item.quantity || 1}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <span className="text-2xl font-black text-[#0f341d]">₹{Number(item.price) * (item.quantity || 1)}</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-4 rounded-2xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all transform active:scale-95 shadow-sm"
                    >
                      <Trash2 size={20} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              {items.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-[40px] border border-dashed border-gray-200 p-20 text-center"
                >
                  <ShoppingCart size={48} className="mx-auto text-gray-200 mb-6" />
                  <p className="text-gray-400 font-bold italic mb-4">Your order tray is currently empty.</p>
                  <Link to="/shop" className="inline-block px-10 py-4 bg-[#0f341d] text-white rounded-2xl font-black hover:bg-[#e15a25] transition-all shadow-lg shadow-[#0f341d]/10">
                    Browse Daily Menu
                  </Link>
                </motion.div>
              )}
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="w-full lg:w-[400px] shrink-0">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-[40px] border border-gray-100 shadow-[0_30px_100px_rgba(15,52,29,0.06)] p-8 lg:p-10 sticky top-32"
            >
              <h2 className="text-2xl font-black text-[#0f341d] mb-8" style={{ fontFamily: "'Outfit', sans-serif" }}>Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-bold text-sm uppercase tracking-wider">
                  <span>Subtotal</span>
                  <span className="text-[#0f341d]">₹{total}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-bold text-sm uppercase tracking-wider">
                  <span>Delivery Fee</span>
                  <span className="text-emerald-600">Complimentary</span>
                </div>
                <div className="flex justify-between text-gray-500 font-bold text-sm uppercase tracking-wider">
                  <span>Packing Fee</span>
                  <span className="text-[#0f341d]">₹0</span>
                </div>
                <div className="pt-6 border-t border-dashed border-gray-200 flex justify-between items-end">
                  <span className="text-sm font-black text-[#0f341d] uppercase tracking-[0.2em]">Grand Total</span>
                  <span className="text-4xl font-black text-[#e15a25] tracking-tighter">₹{total}</span>
                </div>
              </div>

              <button 
                disabled={items.length === 0}
                onClick={() => navigate('/checkout')}
                className="w-full py-5 rounded-2xl bg-[#0f341d] text-white font-black text-lg hover:bg-[#e15a25] transition-all transform active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none shadow-xl shadow-[#0f341d]/20 mb-8 uppercase tracking-widest"
              >
                Proceed to Checkout
              </button>

              {/* Quality & Trust Badges */}
              <div className="grid grid-cols-1 gap-5 pt-8 border-t border-gray-100">
                {[
                  { icon: ShieldCheck, text: "Hygienic Prep", sub: "Safety Protocol Verified" },
                  { icon: Clock, text: "Timely Delivery", sub: "Fresh To Your Home" },
                  { icon: Leaf, text: "100% Pure Veg", sub: "No Added Preservatives" }
                ].map((badge, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#fdf7ef] border border-gray-100 flex items-center justify-center text-[#e15a25]">
                      <badge.icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0f341d] leading-none tracking-wide">{badge.text}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{badge.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default Cart;
