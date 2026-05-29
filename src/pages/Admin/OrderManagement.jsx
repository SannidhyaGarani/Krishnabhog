
import React, { useState, useEffect } from "react";
import { getOrders, updateOrder, assignDeliveryPartner, confirmOrder, rejectOrder } from "../../services/orderService";
import { getDeliveryPartners } from "../../services/deliveryPartnerService";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X } from "lucide-react";

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [partners, setPartners] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const unsubscribeOrders = getOrders((data) => setOrders(data));
    const unsubscribePartners = getDeliveryPartners((data) => setPartners(data));
    return () => {
      unsubscribeOrders();
      unsubscribePartners();
    };
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      if (newStatus === "Confirmed") {
        await confirmOrder(orderId);
      } else if (newStatus === "Cancelled") {
        await rejectOrder(orderId, "Cancelled by admin");
      } else {
        await updateOrder(orderId, { status: newStatus });
      }
      toast.success("Order status updated!");
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleAssignPartner = async (orderId, partnerId) => {
    try {
      if (partnerId) {
        const partner = partners.find((p) => p.id === partnerId);
        await assignDeliveryPartner(orderId, partnerId);
        await updateOrder(orderId, {
          assignedPartnerName: partner?.name,
        });
        toast.success("Delivery partner assigned!");
      }
    } catch (error) {
      toast.error("Failed to assign partner");
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerPhone?.includes(searchTerm) ||
      order.id?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter ? order.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const statusStyles = {
      Pending: "bg-orange-100 text-orange-700",
      Confirmed: "bg-blue-100 text-blue-700",
      Preparing: "bg-yellow-100 text-yellow-700",
      Packed: "bg-indigo-100 text-indigo-700",
      "Out for Delivery": "bg-purple-100 text-purple-700",
      Delivered: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
    };
    return statusStyles[status] || "bg-slate-100 text-slate-700";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Orders</h1>
          <p className="text-slate-500 mt-2">Manage and track all orders</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-lg p-4 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by customer name, phone, or order ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Preparing">Preparing</option>
          <option value="Packed">Packed</option>
          <option value="Out for Delivery">Out for Delivery</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Delivery Partner</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredOrders.map((order, index) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-slate-800">
                      #{order.id.slice(0, 8)}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-800">
                        {order.customerName || "N/A"}
                      </p>
                      <p className="text-slate-500 text-xs">
                        {order.customerPhone || "N/A"}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-slate-600">
                        {order.items?.length || 0} items
                      </p>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      ₹{order.totalAmount || 0}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status || "Pending"}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        className={"px-3 py-1 rounded-full text-xs font-semibold border-none outline-none " + getStatusBadge(order.status)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Packed">Packed</option>
                        <option value="Out for Delivery">
                          Out for Delivery
                        </option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={order.assignedDeliveryPartner || ""}
                        onChange={(e) =>
                          handleAssignPartner(order.id, e.target.value)
                        }
                        className="px-3 py-1 rounded-lg border border-slate-200 text-xs outline-none focus:border-[#0F5E2F]"
                      >
                        <option value="">Assign Partner</option>
                        {partners
                          .filter((p) => p.status === "active")
                          .map((partner) => (
                            <option key={partner.id} value={partner.id}>
                              {partner.name}
                            </option>
                          ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsModalOpen(true);
                        }}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {filteredOrders.length === 0 && (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">📦</p>
            <h3 className="text-xl font-semibold text-slate-700 mb-2">
              No orders found
            </h3>
            <p className="text-slate-500">
              {searchTerm || statusFilter
                ? "Try adjusting your filters"
                : "No orders yet"}
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isModalOpen && selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">
                  Order Details
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase mb-2">
                      Customer Info
                    </h4>
                    <p className="text-slate-800 font-medium">
                      {selectedOrder.customerName || "N/A"}
                    </p>
                    <p className="text-slate-600">
                      {selectedOrder.customerPhone || "N/A"}
                    </p>
                    <p className="text-slate-600">
                      {selectedOrder.customerEmail || "N/A"}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase mb-2">
                      Delivery Address
                    </h4>
                    <p className="text-slate-800">
                      {selectedOrder.address ? 
                        `${selectedOrder.address.houseNumber}, ${selectedOrder.address.street}, ${selectedOrder.address.area}, ${selectedOrder.address.landmark ? selectedOrder.address.landmark + ', ' : ''}${selectedOrder.address.city} - ${selectedOrder.address.pincode}` 
                        : "N/A"}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase mb-3">
                    Ordered Items
                  </h4>
                  <div className="space-y-3">
                    {selectedOrder.items?.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-slate-50 rounded-xl"
                      >
                        <div>
                          <p className="font-medium text-slate-800">
                            {item.name}
                          </p>
                          <p className="text-sm text-slate-500">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="font-bold text-slate-800">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    )) || (
                      <p className="text-slate-500">No items found</p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <p className="text-lg font-semibold text-slate-800">
                    Total Amount
                  </p>
                  <p className="text-2xl font-bold text-[#0F5E2F]">
                    ₹{selectedOrder.totalAmount || 0}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OrderManagement;
