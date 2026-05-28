import React, { useState, useEffect } from "react";
import { useAuth } from "../components/useAuth";
import { db } from "../components/Firebase";
import { doc, getDoc, collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { 
  User, 
  Package, 
  Heart, 
  LogOut, 
  ChevronRight, 
  Settings, 
  ShoppingBag, 
  CreditCard, 
  MapPin, 
  Bell,
  Award,
  Utensils,
  History
} from "lucide-react";
import { motion } from "framer-motion";

const Account = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [stats, setStats] = useState({ cart: 0, wishlist: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          setUserData(userSnap.data());
        }

        const cartSnap = await getDocs(collection(db, "users", user.uid, "cart"));
        const wishlistSnap = await getDocs(collection(db, "users", user.uid, "wishlist"));
        
        const ordersRef = collection(db, "users", user.uid, "orders");
        const ordersQuery = query(ordersRef, orderBy("createdAt", "desc"), limit(3));
        const ordersSnap = await getDocs(ordersQuery);
        
        setRecentOrders(ordersSnap.docs.map(d => ({ id: d.id, ...d.data() })));
        setStats({
          cart: cartSnap.size,
          wishlist: wishlistSnap.size
        });
      } catch (error) {
        console.error("Error fetching account data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, navigate]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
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

  return (
    <div className="min-h-screen bg-[#fdf7ef] pt-12 pb-20 px-6 overflow-hidden">
      <div className="max-w-[1450px] mx-auto">
        
        {/* Profile Premium Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0f341d] rounded-[48px] p-8 md:p-16 mb-12 relative overflow-hidden shadow-2xl shadow-[#0f341d]/10 border border-[#0f341d]/5"
        >
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#e15a25]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative group">
                <div className="w-32 h-32 rounded-[40px] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white overflow-hidden">
                  {userData?.photoURL ? (
                    <img src={userData.photoURL} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User size={56} className="text-white/40" />
                  )}
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#e15a25] rounded-2xl flex items-center justify-center text-white border-4 border-[#0f341d] shadow-lg">
                  <Award size={20} />
                </div>
              </div>
              
              <div className="text-center md:text-left space-y-2">
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {userData?.displayName || "Krishna Bhog Member"}
                </h1>
                <p className="text-white/60 font-medium text-lg">{user?.email}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-5">
                  <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-[11px] font-black uppercase tracking-widest border border-white/10">
                    Platinum Diner
                  </span>
                  <span className="px-4 py-2 rounded-full bg-[#e15a25]/20 text-[#e15a25] text-[11px] font-black uppercase tracking-widest border border-[#e15a25]/20">
                    4,820 Food Points
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-10 py-5 rounded-[24px] bg-white text-[#0f341d] font-black hover:bg-red-50 hover:text-red-600 transition-all shadow-xl shadow-black/10 flex items-center gap-3 uppercase tracking-widest text-xs"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Column: Stats & Vertical Menu */}
          <div className="lg:col-span-4 space-y-8">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              <Link to="/cart" className="group bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm hover:shadow-[0_20px_50px_rgba(15,52,29,0.05)] transition-all">
                <div className="w-14 h-14 rounded-2xl bg-[#0f341d]/5 flex items-center justify-center text-[#e15a25] mb-6 group-hover:bg-[#0f341d] group-hover:text-white transition-all duration-300">
                  <ShoppingBag size={28} />
                </div>
                <p className="text-4xl font-black text-[#0f341d] tracking-tighter">{stats.cart}</p>
                <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mt-2">In Tray</p>
              </Link>
              
              <Link to="/wishlist" className="group bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm hover:shadow-[0_20px_50px_rgba(15,52,29,0.05)] transition-all">
                <div className="w-14 h-14 rounded-2xl bg-[#0f341d]/5 flex items-center justify-center text-[#e15a25] mb-6 group-hover:bg-[#0f341d] group-hover:text-white transition-all duration-300">
                  <Heart size={28} fill="currentColor" />
                </div>
                <p className="text-4xl font-black text-[#0f341d] tracking-tighter">{stats.wishlist}</p>
                <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mt-2">Favorites</p>
              </Link>
            </div>

            {/* Side Navigation */}
            <div className="bg-white rounded-[48px] border border-gray-100 shadow-sm overflow-hidden p-6">
              <h3 className="px-6 py-4 text-[10px] font-black text-[#0f341d]/30 uppercase tracking-[0.3em]">Kitchen Console</h3>
              <div className="space-y-2 mt-2">
                {[
                  { icon: Settings, label: "Profile Settings" },
                  { icon: History, label: "Order History" },
                  { icon: CreditCard, label: "Billing Methods" },
                  { icon: MapPin, label: "Delivery Addresses" },
                  { icon: Bell, label: "Alert Preferences" },
                ].map((item, idx) => (
                  <button key={idx} className="w-full flex items-center justify-between p-5 rounded-[28px] hover:bg-[#fdf7ef] transition-all group text-left">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#0f341d]/5 text-[#0f341d] flex items-center justify-center group-hover:bg-[#0f341d] group-hover:text-white transition-all">
                        <item.icon size={18} />
                      </div>
                      <span className="font-bold text-[#0f341d] text-sm uppercase tracking-wide">{item.label}</span>
                    </div>
                    <ChevronRight size={18} className="text-[#0f341d]/20 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Recent Activity & Rewards */}
          <div className="lg:col-span-8 space-y-12">
            <div className="bg-white rounded-[56px] border border-gray-100 shadow-sm p-10 md:p-14">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h3 className="text-4xl font-black text-[#0f341d] tracking-tighter" style={{ fontFamily: "'Outfit', sans-serif" }}>Recent Orders</h3>
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-2">Tracking your daily thalis and meals.</p>
                </div>
                <Link to="/orders" className="px-8 py-4 rounded-2xl border border-gray-100 text-[10px] font-black text-[#0f341d] uppercase tracking-widest hover:bg-[#0f341d] hover:text-white transition-all shadow-sm">
                  View Full History
                </Link>
              </div>

              {recentOrders.length > 0 ? (
                <div className="space-y-6">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="group flex flex-col sm:flex-row items-center justify-between p-8 rounded-[40px] bg-[#fdf7ef]/30 border border-transparent hover:border-[#0f341d]/10 hover:bg-white transition-all duration-500">
                      <div className="flex items-center gap-6 mb-4 sm:mb-0">
                        <div className="w-16 h-16 rounded-[24px] bg-white flex items-center justify-center text-[#e15a25] border border-gray-50 shadow-sm group-hover:scale-110 transition-transform">
                          <Utensils size={28} />
                        </div>
                        <div>
                          <p className="text-xl font-black text-[#0f341d]">Meal Order #{order.id.slice(0, 8)}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                            {order.createdAt?.toDate().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                      </div>
                      <div className="text-center sm:text-right space-y-2">
                        <p className="text-3xl font-black text-[#e15a25] tracking-tighter">₹{order.total}</p>
                        <span className="inline-flex px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100">
                          {order.status || 'Delivered'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 bg-[#fdf7ef]/20 rounded-[48px] border-2 border-dashed border-gray-100">
                  <div className="w-24 h-24 rounded-[32px] bg-white flex items-center justify-center text-gray-100 mx-auto mb-8 shadow-sm">
                    <ShoppingBag size={48} />
                  </div>
                  <h4 className="text-2xl font-black text-[#0f341d] mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>Your Tray is Empty</h4>
                  <p className="text-gray-400 font-medium mb-10 max-w-xs mx-auto text-sm italic">Begin your culinary journey with Indore's freshest thalis.</p>
                  <Link to="/shop" className="inline-flex items-center gap-4 px-10 py-5 bg-[#0f341d] text-white rounded-[24px] font-black hover:bg-[#e15a25] transition-all shadow-xl shadow-[#0f341d]/10 uppercase tracking-widest text-[11px]">
                    Order Today's Special
                    <ChevronRight size={18} />
                  </Link>
                </div>
              )}
            </div>

            {/* Rewards Banner */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-[#e15a25] rounded-[48px] p-10 md:p-14 text-white relative overflow-hidden shadow-2xl shadow-[#e15a25]/20"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <h3 className="text-4xl font-black tracking-tighter mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>Diner Rewards</h3>
                  <p className="text-white/80 font-medium text-lg">You're only 180 points away from a complimentary Premium Thali.</p>
                </div>
                <button className="px-12 py-5 bg-[#0f341d] text-white rounded-[24px] font-black hover:bg-white hover:text-[#0f341d] transition-all shadow-xl shadow-black/10 uppercase tracking-widest text-xs">
                  Redeem Rewards
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
