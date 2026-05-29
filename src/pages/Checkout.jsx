
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../components/useAuth";
import { auth, db } from "../components/Firebase";
import { collection, doc, getDoc, onSnapshot, writeBatch } from "firebase/firestore";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CreditCard,
  ShoppingBag,
  MapPin,
  Phone,
  User,
  CheckCircle,
  QrCode,
  DollarSign,
  Plus,
  Edit,
  Trash2,
  Zap,
  Sun,
  Moon,
  FileText,
} from "lucide-react";
import {
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../services/addressService";
import { createOrder } from "../services/orderService";
import AddressForm from "../components/AddressForm";

const Checkout = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("COD");
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [deliverySlot, setDeliverySlot] = useState("ASAP");
  const [orderNotes, setOrderNotes] = useState("");

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    // Get cart
    const cartRef = collection(db, "users", user.uid, "cart");
    const unsubCart = onSnapshot(cartRef, (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setCartItems(items);
      setLoading(false);
    });

    // Get addresses
    const unsubAddresses = getAddresses(user.uid, (addrs) => {
      setAddresses(addrs);
      const defaultAddr = addrs.find((a) => a.isDefault);
      if (defaultAddr) {
        setSelectedAddress(defaultAddr);
      } else if (addrs.length > 0) {
        setSelectedAddress(addrs[0]);
      }
    });

    return () => {
      unsubCart();
      unsubAddresses();
    };
  }, [user, navigate]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 1),
    0
  );
  const deliveryCharge = 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryCharge + tax;

  const handleAddAddress = async (addressData) => {
    try {
      const newId = await addAddress(user.uid, addressData);
      if (addresses.length === 0) {
        await setDefaultAddress(user.uid, newId);
      }
      setShowAddressForm(false);
      toast.success("Address added successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add address");
    }
  };

  const handleEditAddress = async (addressData) => {
    try {
      await updateAddress(editingAddress.id, addressData);
      setShowAddressForm(false);
      setEditingAddress(null);
      toast.success("Address updated successfully!");
    } catch (error) {
      toast.error("Failed to update address");
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      await deleteAddress(addressId);
      if (selectedAddress?.id === addressId) {
        setSelectedAddress(null);
      }
      toast.success("Address deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete address");
    }
  };

  const handleSetDefault = async (addressId) => {
    try {
      await setDefaultAddress(user.uid, addressId);
      toast.success("Default address set!");
    } catch (error) {
      toast.error("Failed to set default address");
    }
  };

  const onSubmit = async () => {
    if (!selectedAddress) {
      toast.error("Please select a delivery address");
      return;
    }

    setProcessing(true);
    try {
      // Prepare items with proper productId
      const preparedItems = cartItems.map(item => ({
        ...item,
        productId: item.productId || item.id // Fallback to cart item id if productId is missing
      }));

      const orderData = {
        customerId: user.uid,
        customerName: selectedAddress.fullName,
        customerPhone: selectedAddress.phone,
        customerEmail: user.email,
        address: selectedAddress,
        items: preparedItems,
        subtotal,
        deliveryCharge,
        tax,
        totalAmount: total,
        paymentMethod: selectedPayment,
        deliverySlot,
        notes: orderNotes,
      };

      console.log("Creating order with orderData:", orderData);
      const orderId = await createOrder(orderData);

      // Clear cart
      const batch = writeBatch(db);
      cartItems.forEach((item) => {
        batch.delete(doc(db, "users", user.uid, "cart", item.id));
      });
      await batch.commit();

      toast.success("Order placed successfully!");
      navigate(`/order-success/${orderId}`);
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error(error.message || "Failed to place order. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#e15a25] border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#fdf7ef] flex flex-col items-center justify-center px-6">
        <ShoppingBag size={64} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-black text-[#0f341d] mb-2">Your cart is empty</h2>
        <Link
          to="/shop"
          className="px-8 py-3 bg-[#0f341d] text-white rounded-2xl font-bold"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf7ef] pb-40">
      <div className="bg-white p-5 shadow-sm sticky top-0 z-10 flex items-center gap-4">
        <button
          onClick={() => navigate("/cart")}
          className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-black text-[#0f341d]">Checkout</h1>
      </div>

      <div className="p-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Form Sections */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
            >
              <h2 className="text-xl font-black text-[#0f341d] mb-6 flex items-center gap-2">
                <MapPin size={24} className="text-[#e15a25]" />
                Delivery Address
              </h2>

              <div className="space-y-4 mb-6">
                {addresses.map((addr) => (
                  <motion.div
                    key={addr.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedAddress(addr)}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      selectedAddress?.id === addr.id
                        ? "border-[#e15a25] bg-[#e15a25]/5"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-black text-[#0f341d]">{addr.fullName}</p>
                          {addr.isDefault && (
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm">{addr.phone}</p>
                        <p className="text-gray-600 text-xs mt-1">{addr.fullAddress}</p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingAddress(addr);
                            setShowAddressForm(true);
                          }}
                          className="p-2 text-gray-400 hover:text-[#e15a25] transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteAddress(addr.id);
                          }}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    {!addr.isDefault && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSetDefault(addr.id);
                        }}
                        className="text-[#e15a25] text-xs font-bold mt-2"
                      >
                        Set as Default
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() => {
                  setEditingAddress(null);
                  setShowAddressForm(true);
                }}
                className="w-full py-3 border-2 border-dashed border-gray-200 rounded-2xl text-[#e15a25] font-bold flex items-center justify-center gap-2 hover:border-[#e15a25] transition-colors"
              >
                <Plus size={20} />
                Add New Address
              </button>
            </motion.div>

            {/* Delivery Slot */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
            >
              <h2 className="text-xl font-black text-[#0f341d] mb-6 flex items-center gap-2">
                {/* <Clock size={24} className="text-[#e15a25]" /> */}
                Delivery Slot
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: "ASAP", label: "As Soon As Possible", icon: Zap, color: "text-orange-500" },
                  { id: "LUNCH", label: "Lunch (12PM - 3PM)", icon: Sun, color: "text-yellow-500" },
                  { id: "DINNER", label: "Dinner (7PM - 10PM)", icon: Moon, color: "text-indigo-500" },
                ].map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setDeliverySlot(slot.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      deliverySlot === slot.id
                        ? "border-[#e15a25] bg-[#e15a25]/5"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <slot.icon size={24} className={slot.color} />
                    <p className="font-bold text-[#0f341d] text-sm mt-2">{slot.label}</p>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Order Notes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
            >
              <h2 className="text-xl font-black text-[#0f341d] mb-4 flex items-center gap-2">
                <FileText size={24} className="text-[#e15a25]" />
                Order Notes (Optional)
              </h2>
              <textarea
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Any special instructions? (e.g., less spicy, extra rotis, call before delivery)"
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none resize-none"
                rows={4}
              />
            </motion.div>

            {/* Payment Method */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
            >
              <h2 className="text-xl font-black text-[#0f341d] mb-6 flex items-center gap-2">
                <CreditCard size={24} className="text-[#e15a25]" />
                Payment Method
              </h2>

              <div className="space-y-3">
                {[
                  {
                    id: "COD",
                    label: "Cash On Delivery",
                    icon: DollarSign,
                    desc: "Pay when you receive your order",
                  },
                  {
                    id: "UPI",
                    label: "UPI Payment",
                    icon: QrCode,
                    desc: "Scan QR code or use UPI ID",
                  },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`w-full p-4 rounded-2xl border-2 flex items-start gap-4 transition-all ${
                      selectedPayment === method.id
                        ? "border-[#e15a25] bg-[#e15a25]/5"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        selectedPayment === method.id
                          ? "bg-[#e15a25] text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <method.icon size={20} />
                    </div>
                    <div className="text-left">
                      <p className="font-black text-[#0f341d]">{method.label}</p>
                      <p className="text-sm text-gray-500 mt-1">{method.desc}</p>
                    </div>
                    {selectedPayment === method.id && (
                      <div className="ml-auto">
                        <CheckCircle size={20} className="text-[#e15a25]" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side - Order Summary (Desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <OrderSummary
                items={cartItems}
                subtotal={subtotal}
                deliveryCharge={deliveryCharge}
                tax={tax}
                total={total}
                processing={processing}
                onSubmit={onSubmit}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Order Summary */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4">
        <OrderSummary
          items={cartItems}
          subtotal={subtotal}
          deliveryCharge={deliveryCharge}
          tax={tax}
          total={total}
          processing={processing}
          onSubmit={onSubmit}
          isMobile
        />
      </div>

      {/* Address Form Modal */}
      <AnimatePresence>
        {showAddressForm && (
          <AddressForm
            onSubmit={editingAddress ? handleEditAddress : handleAddAddress}
            onCancel={() => {
              setShowAddressForm(false);
              setEditingAddress(null);
            }}
            initialData={editingAddress}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const OrderSummary = ({
  items,
  subtotal,
  deliveryCharge,
  tax,
  total,
  processing,
  onSubmit,
  isMobile = false,
}) => {
  return (
    <div className={`bg-white rounded-3xl border border-gray-100 shadow-sm ${!isMobile && "p-6"}`}>
      {!isMobile && (
        <h2 className="text-xl font-black text-[#0f341d] mb-6">Order Summary</h2>
      )}

      <div className="space-y-3 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingBag size={16} className="text-gray-400" />
                  </div>
                )}
              </div>
              <div>
                <p className="font-medium text-[#0f341d] text-sm">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
              </div>
            </div>
            <p className="font-bold text-[#0f341d] text-sm">
              ₹{Number(item.price) * (item.quantity || 1)}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-gray-200 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-gray-500 text-sm">Subtotal</p>
          <p className="font-bold text-[#0f341d] text-sm">₹{subtotal}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-gray-500 text-sm">Delivery</p>
          <p className="font-bold text-green-600 text-sm">
            {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-gray-500 text-sm">Taxes</p>
          <p className="font-bold text-[#0f341d] text-sm">₹{tax}</p>
        </div>
        <div className="pt-3 border-t border-dashed border-gray-200 flex items-center justify-between">
          <p className="text-lg font-black text-[#0f341d]">Grand Total</p>
          <p className="text-2xl font-black text-[#e15a25]">₹{total}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={processing}
        className="w-full mt-6 py-4 bg-[#0f341d] text-white font-black rounded-2xl hover:bg-[#e15a25] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {processing ? (
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <CheckCircle size={20} />
            Place Order - ₹{total}
          </>
        )}
      </button>
    </div>
  );
};

export default Checkout;
