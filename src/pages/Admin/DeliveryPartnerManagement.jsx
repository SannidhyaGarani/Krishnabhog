
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  getDeliveryPartners,
  addDeliveryPartner,
  updateDeliveryPartner,
  resetPartnerPassword,
  deleteDeliveryPartner,
} from "../../services/deliveryPartnerService";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit, UserX, RefreshCw, X, Check, XCircle, Trash2 } from "lucide-react";

const DeliveryPartnerManagement = () => {
  const [partners, setPartners] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const unsubscribe = getDeliveryPartners((data) => setPartners(data));
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (editingPartner) {
      setValue("name", editingPartner.name || "");
      setValue("phone", editingPartner.phone || "");
      setValue("email", editingPartner.email || "");
      setValue("vehicleNumber", editingPartner.vehicleNumber || "");
      setValue("status", editingPartner.status || "active");
    }
  }, [editingPartner, setValue]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (editingPartner) {
        await updateDeliveryPartner(editingPartner.id, {
          name: data.name,
          phone: data.phone,
          email: data.email,
          vehicleNumber: data.vehicleNumber,
          status: data.status,
        });
        toast.success("Partner updated successfully!");
      } else {
        await addDeliveryPartner({
          ...data,
          role: "delivery",
        });
        toast.success("Partner added successfully!");
      }
      setIsModalOpen(false);
      setEditingPartner(null);
      reset();
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (email) => {
    if (window.confirm("Are you sure you want to reset the password?")) {
      try {
        await resetPartnerPassword(email);
        toast.success("Password reset email sent!");
      } catch (error) {
        toast.error("Failed to send reset email");
      }
    }
  };

  const handleToggleStatus = async (partner) => {
    try {
      const newStatus = partner.status === "active" ? "inactive" : "active";
      await updateDeliveryPartner(partner.id, { status: newStatus });
      toast.success(`Partner ${newStatus === "active" ? "activated" : "deactivated"}!`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleDeletePartner = async (partner) => {
    if (window.confirm(`Are you sure you want to delete ${partner.name}? This action cannot be undone.`)) {
      try {
        await deleteDeliveryPartner(partner.id);
        toast.success("Partner deleted successfully!");
      } catch (error) {
        toast.error("Failed to delete partner");
      }
    }
  };

  const stats = [
    { label: "Total Partners", value: partners.length, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Partners", value: partners.filter((p) => p.status === "active").length, color: "text-green-600", bg: "bg-green-50" },
    { label: "Inactive Partners", value: partners.filter((p) => p.status === "inactive").length, color: "text-red-600", bg: "bg-red-50" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Delivery Partners</h1>
          <p className="text-slate-500 mt-2">Manage your delivery team</p>
        </div>
        <button
          onClick={() => {
            setEditingPartner(null);
            reset();
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0F5E2F] to-[#168a42] text-white font-semibold rounded-xl shadow-lg shadow-[#0F5E2F]/30 hover:shadow-[#0F5E2F]/50 hover:-translate-y-1 transition-all"
        >
          <Plus size={20} />
          Add Partner
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={stat.bg + " rounded-2xl p-6 border border-white/50 backdrop-blur-sm shadow-lg"}
          >
            <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
            <p className={stat.color + " text-3xl font-bold"}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Vehicle Number</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {partners.map((partner, index) => (
                  <motion.tr
                    key={partner.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#0F5E2F] to-[#168a42] rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                          {partner.name?.charAt(0) || "P"}
                        </div>
                        <p className="font-medium text-slate-800">{partner.name}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{partner.phone}</td>
                    <td className="px-6 py-4 text-slate-600">{partner.email}</td>
                    <td className="px-6 py-4 text-slate-600">{partner.vehicleNumber}</td>
                    <td className="px-6 py-4">
                      <span className={partner.status === "active" ? "px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 bg-green-100 text-green-700" : "px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 bg-red-100 text-red-700"}>
                        {partner.status === "active" ? <Check size={12} /> : <XCircle size={12} />}
                        {partner.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setEditingPartner(partner);
                            setIsModalOpen(true);
                          }}
                          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleResetPassword(partner.email)}
                          className="p-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors"
                        >
                          <RefreshCw size={16} />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(partner)}
                          className={
                            partner.status === "active"
                              ? "p-2 rounded-lg hover:opacity-80 transition-colors bg-red-50 text-red-600 hover:bg-red-100"
                              : "p-2 rounded-lg hover:opacity-80 transition-colors bg-green-50 text-green-600 hover:bg-green-100"
                          }
                        >
                          <UserX size={16} />
                        </button>
                        <button
                          onClick={() => handleDeletePartner(partner)}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                          title="Delete Partner"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {partners.length === 0 && (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🚚</p>
            <h3 className="text-xl font-semibold text-slate-700 mb-2">No delivery partners yet</h3>
            <p className="text-slate-500">Add your first delivery partner to get started</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isModalOpen && (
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
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">
                  {editingPartner ? "Edit Partner" : "Add Partner"}
                </h2>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingPartner(null);
                    reset();
                  }}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                    placeholder="John Doe"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                    placeholder="+91 98765 43210"
                    {...register("phone", { required: "Phone is required" })}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                    placeholder="john@example.com"
                    {...register("email", { required: "Email is required" })}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                {!editingPartner && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                      placeholder="••••••••"
                      {...register("password", {
                        required: "Password is required",
                        minLength: { value: 6, message: "Password must be at least 6 characters" },
                      })}
                    />
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Vehicle Number</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                    placeholder="MH 01 AB 1234"
                    {...register("vehicleNumber", { required: "Vehicle number is required" })}
                  />
                  {errors.vehicleNumber && <p className="text-red-500 text-xs mt-1">{errors.vehicleNumber.message}</p>}
                </div>

                {editingPartner && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
                    <select
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all"
                      {...register("status")}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      setEditingPartner(null);
                      reset();
                    }}
                    className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#0F5E2F] to-[#168a42] text-white font-semibold rounded-xl shadow-lg shadow-[#0F5E2F]/30 hover:shadow-[#0F5E2F]/50 transition-all disabled:opacity-60"
                  >
                    {loading ? "Saving..." : "Save"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DeliveryPartnerManagement;
