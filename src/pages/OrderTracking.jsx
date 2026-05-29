
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Phone,
  ShoppingBag,
  CheckCircle,
  Clock,
  Truck,
  ChefHat,
  Package,
  MapPinCheck,
} from "lucide-react";
import { getOrderById } from "../services/orderService";

const STATUS_ORDER = [
  "Order Placed",
  "Pending",
  "Confirmed",
  "Preparing",
  "Packed",
  "Going To Pickup",
  "Picked Up",
  "On The Way",
  "Reached Nearby",
  "Delivered",
];

const STATUS_ICONS = {
  "Order Placed": ShoppingBag,
  "Pending": Clock,
  "Confirmed": CheckCircle,
  "Preparing": ChefHat,
  "Packed": Package,
  "Going To Pickup": Truck,
  "Picked Up": Package,
  "On The Way": Truck,
  "Reached Nearby": MapPinCheck,
  "Delivered": MapPin,
};

const OrderTracking = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = getOrderById(orderId, (data) => {
      setOrder(data);
      setLoading(false);
    });
    return unsub;
  }, [orderId]);

  const getCurrentStatusIndex = () => {
    if (!order) return -1;
    return STATUS_ORDER.indexOf(order.status);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#e15a25] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex items-center justify-center px-6">
        <div className="text-center">
          <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-black text-[#0f341d] mb-2">Order Not Found</h2>
          <Link to="/shop" className="text-[#e15a25] font-bold">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = getCurrentStatusIndex();

  return (
    <div className="min-h-screen bg-[#fdf7ef] pb-20">
      <div className="bg-white p-5 shadow-sm sticky top-0 z-10 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-black text-[#0f341d]">Order #{orderId.slice(-6)}</h1>
          <p className="text-xs text-gray-500">{order.status}</p>
        </div>
      </div>

      <div className="p-4 max-w-2xl mx-auto">
        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm mb-6"
        >
          <h2 className="text-xl font-black text-[#0f341d] mb-6">Order Status</h2>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-7 top-2 bottom-2 w-0.5 bg-gray-200" />
            
            {STATUS_ORDER.map((status, index) => {
              const Icon = STATUS_ICONS[status] || CheckCircle;
              const isCompleted = index <= currentIndex;
              const isCurrent = index === currentIndex;
              
              return (
                <motion.div
                  key={status}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: isCompleted ? 1 : 0.4, 
                    x: 0 
                  }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 mb-8 last:mb-0"
                >
                  <div className="relative z-10">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isCompleted
                          ? isCurrent
                            ? "bg-[#e15a25] scale-110 shadow-lg shadow-[#e15a25]/30"
                            : "bg-green-600"
                          : "bg-gray-200"
                      }`}
                    >
                      <Icon
                        size={isCurrent ? 28 : 24}
                        className="text-white"
                      />
                    </div>
                    {isCompleted && !isCurrent && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                      >
                        <CheckCircle size={14} className="text-white" />
                      </motion.div>
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <p
                      className={`font-bold text-sm ${
                        isCompleted ? "text-[#0f341d]" : "text-gray-400"
                      }`}
                    >
                      {status}
                    </p>
                    {order.timeline?.[index]?.time && (
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(
                          order.timeline[index].time.toDate?.() || order.timeline[index].time
                        ).toLocaleString()}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Customer Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm mb-6"
        >
          <h2 className="text-xl font-black text-[#0f341d] mb-4">Delivery Details</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-[#e15a25] flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-[#0f341d] text-sm">Address</p>
                <p className="text-gray-600 text-xs">
                  {order.address ? 
                    `${order.address.houseNumber}, ${order.address.street}, ${order.address.area}, ${order.address.landmark ? order.address.landmark + ', ' : ''}${order.address.city} - ${order.address.pincode}` 
                    : order.customerAddress}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={20} className="text-[#e15a25] flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-[#0f341d] text-sm">Contact</p>
                <p className="text-gray-600 text-xs">{order.customerPhone}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm mb-6"
        >
          <h2 className="text-xl font-black text-[#0f341d] mb-4">Ordered Items</h2>
          <div className="space-y-3">
            {order.items?.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#0f341d] text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
                <p className="font-bold text-[#0f341d] text-sm">
                  ₹{Number(item.price) * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 mt-4 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-500 text-sm">Subtotal</p>
              <p className="font-bold text-[#0f341d] text-sm">
                ₹{order.subtotal || order.totalAmount}
              </p>
            </div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-500 text-sm">Delivery</p>
              <p className="font-bold text-green-600 text-sm">Free</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-dashed border-gray-200">
              <p className="font-black text-[#0f341d]">Total</p>
              <p className="text-xl font-black text-[#e15a25]">
                ₹{order.totalAmount}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Delivery Proof */}
        {order.deliveryProof && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
          >
            <h2 className="text-xl font-black text-[#0f341d] mb-4">
              Delivery Proof
            </h2>
            <img
              src={order.deliveryProof.imageUrl}
              alt="Delivery Proof"
              className="w-full rounded-2xl border border-gray-100"
            />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
