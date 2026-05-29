
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, ArrowLeft, ShoppingBag, MapPin, Clock, Phone } from "lucide-react";
import { getOrderById } from "../services/orderService";

const OrderSuccess = () => {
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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#e15a25] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf7ef] pb-20">
      <div className="bg-white p-5 shadow-sm sticky top-0 z-10 flex items-center gap-4">
        <button onClick={() => navigate("/shop")} className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-black text-[#0f341d]">Order Confirmed</h1>
      </div>

      <div className="p-4 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm text-center mb-8"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={64} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-black text-[#0f341d] mb-3">Thank You!</h1>
          <p className="text-gray-600 mb-2">Your order has been placed successfully</p>
          <p className="text-2xl font-black text-[#e15a25]">#{orderId.slice(-6)}</p>
        </motion.div>

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm mb-6"
          >
            <h2 className="text-xl font-black text-[#0f341d] mb-4">Order Details</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-[#e15a25] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-[#0f341d] text-sm">Delivery Address</p>
                  <p className="text-gray-600 text-xs">{order.address?.fullAddress || order.customerAddress}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Phone size={20} className="text-[#e15a25] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-[#0f341d] text-sm">Contact</p>
                  <p className="text-gray-600 text-xs">{order.customerPhone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-[#e15a25] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-[#0f341d] text-sm">Estimated Delivery</p>
                  <p className="text-gray-600 text-xs">Within 45 minutes</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <h3 className="font-bold text-[#0f341d] mb-3">Ordered Items</h3>
              <div className="space-y-3">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#0f341d] text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-[#0f341d] text-sm">₹{Number(item.price) * item.quantity}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-500 text-sm">Subtotal</p>
                <p className="font-bold text-[#0f341d] text-sm">₹{order.subtotal || order.totalAmount}</p>
              </div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-500 text-sm">Delivery</p>
                <p className="font-bold text-green-600 text-sm">Free</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-dashed border-gray-200">
                <p className="font-black text-[#0f341d]">Total</p>
                <p className="text-xl font-black text-[#e15a25]">₹{order.totalAmount}</p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to={`/order/${orderId}`}
            className="py-4 bg-[#0f341d] text-white font-black rounded-2xl flex items-center justify-center gap-2"
          >
            <ShoppingBag size={20} />
            Track Order
          </Link>
          <Link
            to="/shop"
            className="py-4 bg-gray-100 text-[#0f341d] font-black rounded-2xl flex items-center justify-center gap-2"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
