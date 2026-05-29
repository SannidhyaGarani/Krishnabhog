import React, { useState, useEffect } from "react";
import { useAuth } from "../components/useAuth";
import { db } from "../components/Firebase";
import { doc, getDoc, collection, getDocs, query, where, orderBy, limit, onSnapshot } from "firebase/firestore";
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
  History,
  Plus,
  Edit,
  Trash2,
  Check,
  Eye
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { getAddresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } from "../services/addressService";
import AddressForm from "../components/AddressForm";

const Account = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [stats, setStats] = useState({ cart: 0, wishlist: 0 });
  const [loading, setLoading] = useState(true);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [activeTab, setActiveTab] = useState("orders");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    let unsubscribeOrders = null;

    const fetchData = async () => {
      try {
        // Check if user is a customer (has displayName property) or admin/delivery (Firebase User)
        const customerDocRef = doc(db, "customers", user.uid);
        const customerDocSnap = await getDoc(customerDocRef);
        if (customerDocSnap.exists()) {
          setUserData(customerDocSnap.data());
        }

        const cartSnap = await getDocs(collection(db, "users", user.uid, "cart"));
        const wishlistSnap = await getDocs(collection(db, "users", user.uid, "wishlist"));
        
        // Set up realtime listener for orders from top-level collection
        const ordersRef = collection(db, "orders");
        const ordersQuery = query(ordersRef, where("customerId", "==", user.uid), orderBy("createdAt", "desc"), limit(5));
        
        unsubscribeOrders = onSnapshot(ordersQuery, (ordersSnap) => {
          const orders = ordersSnap.docs.map(d => ({ id: d.id, ...d.data() }));
          console.log("Orders loaded from Firestore:", orders);
          setRecentOrders(orders);
        }, (err) => {
          console.error("Error fetching orders:", err);
        });
        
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

    // Set up realtime listener for addresses
    const unsubAddresses = getAddresses(user.uid, (addrs) => {
      setAddresses(addrs);
    });

    return () => {
      unsubAddresses();
      if (unsubscribeOrders) unsubscribeOrders();
    };
  }, [user, navigate]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleAddAddress = () => {
    setEditingAddress(null);
    setShowAddressModal(true);
  };

  const handleEditAddress = (address) => {
    setEditingAddress(address);
    setShowAddressModal(true);
  };

  const handleDeleteAddress = async (addressId) => {
    if (confirm("Are you sure you want to delete this address?")) {
      try {
        await deleteAddress(addressId);
        setAddresses(prev => prev.filter(a => a.id !== addressId));
        toast.success("Address deleted!");
      } catch (error) {
        console.error(error);
        toast.error("Failed to delete address");
      }
    }
  };

  const handleSetDefaultAddress = async (addressId) => {
    try {
      await setDefaultAddress(user.uid, addressId);
      setAddresses(prev => prev.map(a => ({
        ...a,
        isDefault: a.id === addressId
      })));
      toast.success("Default address set!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to set default address");
    }
  };

  const handleAddressSubmit = async (addressData) => {
    try {
      if (editingAddress) {
        await updateAddress(editingAddress.id, addressData);
        setAddresses(prev => prev.map(a => 
          a.id === editingAddress.id ? { ...a, ...addressData } : a
        ));
        toast.success("Address updated!");
      } else {
        const newAddressId = await addAddress(user.uid, addressData);
        // Fetch the added address to get all fields
        const addressesNow = await new Promise(resolve => {
          const unsub = getAddresses(user.uid, (addrs) => {
            unsub();
            resolve(addrs);
          });
        });
        setAddresses(addressesNow);
        toast.success("Address added!");
      }
      setShowAddressModal(false);
      setEditingAddress(null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to save address");
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      "Pending": "bg-orange-100 text-orange-700",
      "Confirmed": "bg-blue-100 text-blue-700",
      "Preparing": "bg-yellow-100 text-yellow-700",
      "Packed": "bg-purple-100 text-purple-700",
      "Going To Pickup": "bg-pink-100 text-pink-700",
      "Picked Up": "bg-indigo-100 text-indigo-700",
      "On The Way": "bg-orange-100 text-orange-700",
      "Reached Nearby": "bg-red-100 text-red-700",
      "Delivered": "bg-green-100 text-green-700"
    };
    return colors[status] || "bg-gray-100 text-gray-700";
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
                  { icon: History, label: "Order History", tab: "orders" },
                  { icon: MapPin, label: "Delivery Addresses", tab: "addresses" },
                  { icon: Settings, label: "Profile Settings" },
                  { icon: CreditCard, label: "Billing Methods" },
                  { icon: Bell, label: "Alert Preferences" },
                ].map((item, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => item.tab && setActiveTab(item.tab)}
                    className={`w-full flex items-center justify-between p-5 rounded-[28px] transition-all group text-left ${
                      activeTab === item.tab 
                        ? "bg-[#fdf7ef] border border-[#e15a25]/10" 
                        : "hover:bg-[#fdf7ef]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        activeTab === item.tab 
                          ? "bg-[#e15a25] text-white" 
                          : "bg-[#0f341d]/5 text-[#0f341d] group-hover:bg-[#0f341d] group-hover:text-white"
                      }`}>
                        <item.icon size={18} />
                      </div>
                      <span className={`font-bold text-sm uppercase tracking-wide ${
                        activeTab === item.tab ? "text-[#e15a25]" : "text-[#0f341d]"
                      }`}>{item.label}</span>
                    </div>
                    <ChevronRight size={18} className={`transition-transform ${
                      activeTab === item.tab ? "text-[#e15a25]" : "text-[#0f341d]/20 group-hover:translate-x-1"
                    }`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Active Tab Content */}
          <div className="lg:col-span-8 space-y-12">
            <AnimatePresence mode="wait">
              {activeTab === "orders" ? (
                <motion.div 
                  key="orders"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[56px] border border-gray-100 shadow-sm p-10 md:p-14"
                >
                  <div className="flex items-center justify-between mb-12">
                    <div>
                      <h3 className="text-4xl font-black text-[#0f341d] tracking-tighter" style={{ fontFamily: "'Outfit', sans-serif" }}>Order History</h3>
                      <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-2">Tracking your daily thalis and meals.</p>
                    </div>
                  </div>

                  {recentOrders.length > 0 ? (
        <div className="space-y-6">
          {recentOrders.map((order) => (
            <div 
              key={order.id} 
              onClick={() => navigate(`/order/${order.id}`)}
              className="group cursor-pointer flex flex-col p-8 rounded-[40px] bg-[#fdf7ef]/30 border border-transparent hover:border-[#0f341d]/10 hover:bg-white transition-all duration-500">
              <div className="flex flex-col sm:flex-row items-start justify-between mb-6">
                <div>
                  <p className="text-2xl font-black text-[#0f341d]">Order #{order.id.slice(-6)}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                    {order.createdAt?.toDate?.() ? 
                      order.createdAt.toDate().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) 
                      : ''}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-4 sm:mt-0">
                  <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/order/${order.id}`);
                    }}
                    className="px-4 py-2 rounded-full bg-[#0f341d] text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#e15a25] transition-all flex items-center gap-2">
                    <Eye size={12} />
                    Track
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                {order.items?.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl border border-gray-100">
                    <span className="text-sm font-bold text-[#0f341d]">{item.name}</span>
                    <span className="text-xs text-gray-400">x{item.quantity}</span>
                  </div>
                ))}
                {order.items?.length > 3 && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl border border-gray-100">
                    <span className="text-xs text-gray-400">+{order.items.length - 3} more</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-500">
                  Total <span className="font-bold text-gray-800 text-lg">₹{order.totalAmount}</span>
                </div>
                <div className="text-sm text-gray-500">
                  {order.paymentMethod}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
                    <div className="text-center py-24 bg-[#fdf7ef]/20 rounded-[48px] border-2 border-dashed border-gray-100">
                      <div className="w-24 h-24 rounded-[32px] bg-white flex items-center justify-center text-gray-100 mx-auto mb-8 shadow-sm">
                        <ShoppingBag size={48} />
                      </div>
                      <h4 className="text-2xl font-black text-[#0f341d] mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>No Orders Yet</h4>
                      <p className="text-gray-400 font-medium mb-10 max-w-xs mx-auto text-sm italic">Begin your culinary journey with Indore's freshest thalis.</p>
                      <Link to="/shop" className="inline-flex items-center gap-4 px-10 py-5 bg-[#0f341d] text-white rounded-[24px] font-black hover:bg-[#e15a25] transition-all shadow-xl shadow-[#0f341d]/10 uppercase tracking-widest text-[11px]">
                        Order Today's Special
                        <ChevronRight size={18} />
                      </Link>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  key="addresses"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[56px] border border-gray-100 shadow-sm p-10 md:p-14"
                >
                  <div className="flex items-center justify-between mb-12">
                    <div>
                      <h3 className="text-4xl font-black text-[#0f341d] tracking-tighter" style={{ fontFamily: "'Outfit', sans-serif" }}>Delivery Addresses</h3>
                      <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-2">Manage your delivery locations.</p>
                    </div>
                    <button
                      onClick={handleAddAddress}
                      className="flex items-center gap-3 px-6 py-4 bg-[#0f341d] text-white rounded-2xl font-black hover:bg-[#e15a25] transition-all shadow-lg shadow-[#0f341d]/10 uppercase tracking-widest text-xs"
                    >
                      <Plus size={18} />
                      Add Address
                    </button>
                  </div>

                  {addresses.length > 0 ? (
                    <div className="space-y-6">
                      {addresses.map((address) => (
                        <div key={address.id} className="group p-8 rounded-[40px] bg-[#fdf7ef]/30 border border-transparent hover:border-[#0f341d]/10 hover:bg-white transition-all duration-500">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <h4 className="text-xl font-black text-[#0f341d]">{address.fullName}</h4>
                              {address.isDefault && (
                                <span className="px-3 py-1 rounded-full bg-[#e15a25]/10 text-[#e15a25] text-[10px] font-black uppercase tracking-widest">
                                  Default
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleEditAddress(address)}
                                className="p-3 rounded-xl bg-gray-100 text-gray-600 hover:bg-[#0f341d] hover:text-white transition-all"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDeleteAddress(address.id)}
                                className="p-3 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>

                          <p className="text-gray-600 mb-4">
                            {address.houseNumber}, {address.street}, {address.area}, {address.landmark ? address.landmark + ', ' : ''}{address.city} - {address.pincode}, {address.state}
                          </p>

                          <p className="text-sm font-bold text-[#0f341d] mb-6">
                            Phone: {address.phone}
                          </p>

                          {!address.isDefault && (
                            <button
                              onClick={() => handleSetDefaultAddress(address.id)}
                              className="flex items-center gap-2 px-5 py-3 bg-white border border-[#0f341d]/10 text-[#0f341d] rounded-2xl font-bold text-sm hover:bg-[#0f341d] hover:text-white transition-all"
                            >
                              <Check size={16} />
                              Set as Default
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-24 bg-[#fdf7ef]/20 rounded-[48px] border-2 border-dashed border-gray-100">
                      <div className="w-24 h-24 rounded-[32px] bg-white flex items-center justify-center text-gray-100 mx-auto mb-8 shadow-sm">
                        <MapPin size={48} />
                      </div>
                      <h4 className="text-2xl font-black text-[#0f341d] mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>No Addresses Yet</h4>
                      <p className="text-gray-400 font-medium mb-10 max-w-xs mx-auto text-sm italic">Add your delivery address to start ordering.</p>
                      <button
                        onClick={handleAddAddress}
                        className="inline-flex items-center gap-4 px-10 py-5 bg-[#0f341d] text-white rounded-[24px] font-black hover:bg-[#e15a25] transition-all shadow-xl shadow-[#0f341d]/10 uppercase tracking-widest text-[11px]"
                      >
                        <Plus size={18} />
                        Add Your First Address
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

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

      {/* Address Modal */}
      <AnimatePresence>
        {showAddressModal && (
          <AddressForm
            address={editingAddress}
            onClose={() => { setShowAddressModal(false); setEditingAddress(null); }}
            onSubmit={handleAddressSubmit}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Account;
