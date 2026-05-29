
import React from "react";
import { useForm } from "react-hook-form";
import { X } from "lucide-react";
import { motion } from "framer-motion";

const AddressForm = ({ onSubmit, onCancel, initialData = null }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: initialData || {
      fullName: "",
      phone: "",
      houseNumber: "",
      street: "",
      area: "",
      landmark: "",
      city: "",
      state: "",
      pincode: "",
    },
  });

  const submitHandler = (data) => {
    const fullAddress = `${data.houseNumber}, ${data.street}, ${data.area}, ${data.landmark ? data.landmark + ", " : ""}${data.city}, ${data.state} - ${data.pincode}`;
    onSubmit({ ...data, fullAddress });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center z-50"
      onClick={onCancel}
    >
      <div
        className="bg-white w-full sm:max-w-md rounded-t-[32px] sm:rounded-[32px] p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-[#0f341d]">
            {initialData ? "Edit Address" : "Add Address"}
          </h2>
          <button
            onClick={onCancel}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(submitHandler)} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-2">
              Full Name
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
              placeholder="Enter full name"
              {...register("fullName", { required: "Full name is required" })}
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
              placeholder="+91 98765 43210"
              {...register("phone", { required: "Phone number is required" })}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-2">
              House/Flat No
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
              placeholder="House/Flat number"
              {...register("houseNumber", { required: "House number is required" })}
            />
            {errors.houseNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.houseNumber.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-2">
              Street/Society
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
              placeholder="Street, Society, etc."
              {...register("street", { required: "Street is required" })}
            />
            {errors.street && (
              <p className="text-red-500 text-xs mt-1">{errors.street.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-2">
              Area/Locality
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
              placeholder="Area, Locality"
              {...register("area", { required: "Area is required" })}
            />
            {errors.area && (
              <p className="text-red-500 text-xs mt-1">{errors.area.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-2">
              Landmark (Optional)
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
              placeholder="Nearby landmark"
              {...register("landmark")}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-[#0f341d] mb-2">
                City
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
                placeholder="City"
                {...register("city", { required: "City is required" })}
              />
              {errors.city && (
                <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-bold text-[#0f341d] mb-2">
                State
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
                placeholder="State"
                {...register("state", { required: "State is required" })}
              />
              {errors.state && (
                <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-2">
              Pincode
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none"
              placeholder="Pincode"
              {...register("pincode", { required: "Pincode is required" })}
            />
            {errors.pincode && (
              <p className="text-red-500 text-xs mt-1">{errors.pincode.message}</p>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-4 bg-gray-100 text-[#0f341d] font-black rounded-2xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-4 bg-[#e15a25] text-white font-black rounded-2xl"
            >
              Save Address
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default AddressForm;
