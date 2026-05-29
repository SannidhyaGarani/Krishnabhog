
import React, { useState, useEffect } from "react";
import { auth, db } from "../../components/Firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Truck, ShoppingBag, CheckCircle, Clock, Package, ArrowRight, LogOut } from "lucide-react";

const statusOrder = [
  "Assigned", "Preparing", "Packed", "Going To Pickup", 
  "Picked Up", "On The Way", "Reached Nearby", "Delivered"
];

const DeliveryDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    assigned: 0,
    pending: 0,
    deliveredToday: 0,
    earnings: 0,
    active: true
  });
  const navigate = useNavigate();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;
    
    const q = query(
      collection(db, "orders"), 
      where("assignedDeliveryPartner", "==", user.uid)
    );
    
    const unsub = onSnapshot(q, (snap) => {
      const orderData = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setOrders(orderData);
      
      const today = new Date().toDateString();
      const deliveredToday = orderData.filter(
        o => o.status === "Delivered" && new Date(o.updatedAt?.toDate()).toDateString() === today
      ).length;
      const pending = orderData.filter(o => o.status !== "Delivered").length;
      
      setStats({
        assigned: orderData.length,
        pending,
        deliveredToday,
        earnings: deliveredToday * 50,
        active: true
      });
      setLoading(false);
    });
    
    return unsub;
  }, []);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/delivery/login");
  };

  const cards = [
    {
      title: "Assigned Orders",
      value: stats.assigned,
      icon: Package,
      color: "#0f341d"
    },
    {
      title: "Pending Deliveries",
      value: stats.pending,
      icon: Clock,
      color: "#e15a25"
    },
    {
      title: "Delivered Today",
      value: stats.deliveredToday,
      icon: CheckCircle,
      color: "#10b981"
    },
    {
      title: "Today's Earnings",
      value: `₹${stats.earnings}`,
      icon: ShoppingBag,
      color: "#8b5cf6"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fdf7ef] pb-20">
      <div className="bg-gradient-to-br from-[#0f341d] to-[#0a2314] text-white p-4 rounded-b-[24px]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-black">Hello Partner! 👋</h1>
            <p className="text-white/70 text-xs font-medium">Let's deliver some happiness</p>
          </div>
          <button 
            onClick={handleLogout}
            className="p-2.5 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
          >
            <LogOut size={18} />
          </button>
        </div>

        <div className="flex items-center gap-2.5 bg-white/10 p-3 rounded-xl">
          <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
          </div>
          <div>
            <p className="font-bold text-sm">Active Status</p>
            <p className="text-xs text-white/70">Ready for deliveries</p>
          </div>
        </div>
      </div>

      <div className="px-3 -mt-4">
        <div className="grid grid-cols-2 gap-3">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-2.5"
                style={{ backgroundColor: `${card.color}15` }}
              >
                <card.icon size={20} style={{ color: card.color }} />
              </div>
              <p className="text-2xl font-black text-[#0f341d]">{card.value}</p>
              <p className="text-xs text-gray-500 font-medium">{card.title}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-black text-[#0f341d]">Today's Orders</h2>
            <button 
              onClick={() => navigate("/delivery/orders")}
              className="text-[#e15a25] font-bold text-sm flex items-center gap-1"
            >
              View All <ArrowRight size={14} />
            </button>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-xl p-4 border border-gray-100 animate-pulse">
                  <div className="h-3.5 bg-gray-200 rounded w-1/2 mb-2.5" />
                  <div className="h-2.5 bg-gray-200 rounded w-full mb-1.5" />
                  <div className="h-2.5 bg-gray-200 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 3).map(order => (
                <motion.div
                  key={order.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/delivery/order/${order.id}`)}
                  className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                      #{order.id.slice(-6)}
                    </span>
                    <span 
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        statusOrder.indexOf(order.status) >= statusOrder.indexOf("Picked Up") 
                          ? "bg-green-100 text-green-700" 
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#0f341d] text-sm">{order.customerName}</h3>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{order.customerAddress}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-black text-[#e15a25] text-sm">₹{order.totalAmount}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); navigate(`/delivery/order/${order.id}`); }}
                      className="px-3.5 py-1.5 bg-[#0f341d] text-white rounded-lg text-xs font-bold"
                    >
                      View
                    </button>
                  </div>
                </motion.div>
              ))}
              {orders.length === 0 && (
                <div className="text-center py-8 bg-white rounded-xl border border-gray-100">
                  <Truck size={40} className="mx-auto text-gray-300 mb-2" />
                  <p className="text-gray-500 font-medium text-sm">No orders yet</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3 flex gap-3">
        <button 
          onClick={() => navigate("/delivery")}
          className="flex-1 py-3.5 bg-[#0f341d] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2"
        >
          <Truck size={18} />
          Dashboard
        </button>
        <button 
          onClick={() => navigate("/delivery/orders")}
          className="flex-1 py-3.5 bg-gray-100 text-[#0f341d] rounded-xl font-bold text-sm flex items-center justify-center gap-2"
        >
          <Package size={18} />
          Orders
        </button>
      </div>
    </div>
  );
};

export default DeliveryDashboard;
