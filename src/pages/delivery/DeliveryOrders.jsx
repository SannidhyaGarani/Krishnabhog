
import React, { useState, useEffect } from "react";
import { auth, db } from "../../components/Firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Truck, Phone, Eye } from "lucide-react";

const statusColors = {
  "Assigned": "bg-blue-100 text-blue-700",
  "Preparing": "bg-yellow-100 text-yellow-700",
  "Packed": "bg-purple-100 text-purple-700",
  "Going To Pickup": "bg-pink-100 text-pink-700",
  "Picked Up": "bg-indigo-100 text-indigo-700",
  "On The Way": "bg-orange-100 text-orange-700",
  "Reached Nearby": "bg-red-100 text-red-700",
  "Delivered": "bg-green-100 text-green-700"
};

const DeliveryOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;
    
    const q = query(
      collection(db, "orders"), 
      where("assignedDeliveryPartner", "==", user.uid)
    );
    
    const unsub = onSnapshot(q, (snap) => {
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    
    return unsub;
  }, []);

  return (
    <div className="min-h-screen bg-[#fdf7ef]">
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate("/delivery")}
            className="p-2.5 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-xl font-black text-[#0f341d]">My Orders</h1>
        </div>
      </div>

      <div className="p-3">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-xl p-4 border border-gray-100 animate-pulse">
                <div className="h-3.5 bg-gray-200 rounded w-1/2 mb-2.5" />
                <div className="h-2.5 bg-gray-200 rounded w-full mb-1.5" />
                <div className="h-2.5 bg-gray-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map(order => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"
              >
                <div className="flex items-start justify-between mb-2.5">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                    #{order.id.slice(-6)}
                  </span>
                    <h3 className="font-bold text-[#0f341d] text-sm mt-1">{order.customerName}</h3>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </div>
                
                <div className="space-y-1.5 text-xs text-gray-600 mb-3">
                  <p className="flex items-center gap-1.5">
                    <Phone size={12} />
                    {order.customerPhone}
                  </p>

                  <p className="line-clamp-2">
                    {order.address ? 
                      `${order.address.houseNumber}, ${order.address.street}, ${order.address.area}, ${order.address.city} - ${order.address.pincode}` 
                      : ''}
                  </p>

                </div>

                <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Total</p>
                    <p className="text-lg font-black text-[#e15a25]">₹{order.totalAmount}</p>
                  </div>
                  <button 
                    onClick={() => navigate(`/delivery/order/${order.id}`)}
                    className="px-4 py-2 bg-[#0f341d] text-white rounded-lg text-xs font-bold flex items-center gap-1.5"
                  >
                    <Eye size={14} />
                    View
                  </button>
                </div>
              </motion.div>
            ))}
            {orders.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                <Truck size={40} className="mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500 font-medium text-sm">No orders yet</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3 flex gap-3">
        <button 
          onClick={() => navigate("/delivery")}
          className="flex-1 py-3.5 bg-gray-100 text-[#0f341d] rounded-xl font-bold text-sm flex items-center justify-center gap-2"
        >
          <Truck size={18} />
          Dashboard
        </button>
        <button 
          onClick={() => navigate("/delivery/orders")}
          className="flex-1 py-3.5 bg-[#0f341d] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2"
        >
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Orders
        </button>
      </div>
    </div>
  );
};

export default DeliveryOrders;
