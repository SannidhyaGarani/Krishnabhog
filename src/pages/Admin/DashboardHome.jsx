
import React, { useState, useEffect } from "react";
import { getProducts } from "../../services/productService";
import { getOrders } from "../../services/orderService";
import { getDeliveryPartners } from "../../services/deliveryPartnerService";
import { motion } from "framer-motion";
import { Package, ShoppingCart, CheckCircle, Users } from "lucide-react";

const DashboardHome = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeProducts = getProducts((data) => setProducts(data));
    const unsubscribeOrders = getOrders((data) => setOrders(data));
    const unsubscribePartners = getDeliveryPartners((data) => setPartners(data));

    setLoading(false);

    return () => {
      unsubscribeProducts();
      unsubscribeOrders();
      unsubscribePartners();
    };
  }, []);

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Total Orders",
      value: orders.length,
      icon: ShoppingCart,
      color: "from-purple-500 to-purple-600",
      bg: "bg-purple-50",
    },
    {
      label: "Pending Orders",
      value: orders.filter((o) => o.status === "Pending").length,
      icon: CheckCircle,
      color: "from-orange-500 to-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Delivered Orders",
      value: orders.filter((o) => o.status === "Delivered").length,
      icon: CheckCircle,
      color: "from-green-500 to-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Active Delivery Partners",
      value: partners.filter((p) => p.status === "active").length,
      icon: Users,
      color: "from-[#0F5E2F] to-[#168a42]",
      bg: "bg-[#0F5E2F]/5",
    },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-2">Welcome back, Admin!</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={stat.bg + " rounded-2xl p-6 border border-white/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"}
          >
            <div
              className={"w-12 h-12 rounded-xl bg-gradient-to-br " + stat.color + " flex items-center justify-center mb-4 shadow-lg"}
            >
              <stat.icon className="text-white" size={24} />
            </div>
            <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/80 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-lg p-6"
      >
        <h2 className="text-xl font-bold text-slate-800 mb-6">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50">
              <tr>
                <th className="px-6 py-3 rounded-tl-xl">Order ID</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 rounded-tr-xl">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order, index) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="bg-white border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-slate-800">
                      #{order.id.slice(0, 8)}
                    </td>
                    <td className="px-6 py-4">
                      {order.customerName || "N/A"}
                    </td>
                    <td className="px-6 py-4">
                      ₹{order.totalAmount || 0}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={
                          order.status === "Delivered"
                            ? "px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700"
                            : order.status === "Pending"
                            ? "px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700"
                            : "px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700"
                        }
                      >
                        {order.status || "Pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {order.createdAt
                        ? new Date(
                            order.createdAt.toDate?.() || order.createdAt
                          ).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-12 text-center text-slate-500"
                  >
                    No orders yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardHome;
