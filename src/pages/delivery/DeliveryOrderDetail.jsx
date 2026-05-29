
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { auth, db } from "../../components/Firebase";
import { doc, getDoc, updateDoc, serverTimestamp, onSnapshot, Timestamp } from "firebase/firestore";
import { uploadImageToCloudinary } from "../../utils/cloudinary";
import { updateOrderStatus } from "../../services/orderService";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Phone, MessageCircle, CheckCircle, Upload, Camera, MapPin } from "lucide-react";
import { toast } from "react-hot-toast";

const statusOrder = [
  "Order Placed", "Pending", "Confirmed", "Assigned", "Preparing", "Packed", "Going To Pickup", 
  "Picked Up", "On The Way", "Reached Nearby", "Delivered"
];

const DeliveryOrderDetail = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "orders", orderId), (snap) => {
      if (snap.exists()) {
        setOrder({ id: snap.id, ...snap.data() });
      }
      setLoading(false);
    });
    return unsub;
  }, [orderId]);

  const currentIndex = order ? statusOrder.indexOf(order.status) : 0;

  const updateStatus = async (newStatus) => {
    if (newStatus === "Delivered" && !selectedFile) {
      toast.error("Please upload delivery proof first!");
      return;
    }

    try {
      if (newStatus === "Delivered" && selectedFile) {
        // For delivery status with proof
        const imageUrl = await uploadImageToCloudinary(selectedFile);
        const orderRef = doc(db, "orders", orderId);
        const orderSnap = await getDoc(orderRef);
        const currentOrder = orderSnap.data();
        
        await updateDoc(orderRef, {
          status: newStatus,
          updatedAt: serverTimestamp(),
          deliveryProof: {
            imageUrl,
            uploadedAt: Timestamp.now()
          },
          timeline: [
            ...(currentOrder.timeline || []),
            { status: newStatus, time: Timestamp.now(), updatedBy: auth.currentUser.uid }
          ]
        });
      } else {
        // regular status update
        const orderRef = doc(db, "orders", orderId);
        const orderSnap = await getDoc(orderRef);
        const currentOrder = orderSnap.data();
        
        await updateDoc(orderRef, {
          status: newStatus,
          updatedAt: serverTimestamp(),
          timeline: [
            ...(currentOrder.timeline || []),
            { status: newStatus, time: Timestamp.now(), updatedBy: auth.currentUser.uid }
          ]
        });
      }
      toast.success("Status updated!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update status");
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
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
      <div className="min-h-screen bg-[#fdf7ef] flex items-center justify-center">
        <p className="text-gray-500">Order not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf7ef] pb-28">
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center gap-3">
        <button 
          onClick={() => navigate(-1)}
          className="p-2.5 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-lg font-black text-[#0f341d]">Order #{orderId.slice(-6)}</h1>
          <p className="text-[10px] text-gray-500">{order.customerName}</p>
        </div>
      </div>

      <div className="p-3 space-y-3">
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <h2 className="text-base font-black text-[#0f341d] mb-3 flex items-center gap-2">
            <MapPin size={18} className="text-[#e15a25]" />
            Customer Info
          </h2>
          <p className="font-bold text-[#0f341d] text-sm">{order.customerName}</p>
          <p className="text-gray-600 mt-0.5 text-xs">
            {order.address ? 
              `${order.address.houseNumber}, ${order.address.street}, ${order.address.area}, ${order.address.landmark ? order.address.landmark + ', ' : ''}${order.address.city} - ${order.address.pincode}` 
              : ''}
          </p>
          <div className="flex gap-2.5 mt-3">
            <a 
              href={`tel:${order.customerPhone}`}
              className="flex-1 py-2.5 bg-[#0f341d] text-white rounded-lg font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <Phone size={16} />
              Call
            </a>
            <a 
              href={`https://wa.me/${order.customerPhone.replace(/\D/g, '')}`}
              className="flex-1 py-2.5 bg-green-500 text-white rounded-lg font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <h2 className="text-base font-black text-[#0f341d] mb-3">Order Timeline</h2>
          <div className="relative">
            {statusOrder.slice(3).map((status, i) => { // Only show from Assigned onwards for delivery panel
              const statusIndex = i + 3;
              const isCompleted = statusIndex <= currentIndex;
              const isActive = statusIndex === currentIndex;
              
              return (
                <div key={status} className="flex gap-3 mb-4 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div 
                      className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                        isCompleted ? (isActive ? "bg-[#e15a25]" : "bg-green-500") : "bg-gray-200"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle size={16} className="text-white" />
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full bg-gray-400" />
                      )}
                    </div>
                    {i < statusOrder.slice(3).length - 1 && (
                      <div 
                        className={`w-0.5 flex-1 mt-0.5 ${isCompleted ? "bg-green-500" : "bg-gray-200"}`}
                      />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className={`font-bold text-xs ${isCompleted ? "text-[#0f341d]" : "text-gray-400"}`}>
                      {status}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {order.status !== "Delivered" && (
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <h2 className="text-base font-black text-[#0f341d] mb-3">Update Status</h2>
            
            {currentIndex < statusOrder.length - 1 && (
              <div className="mb-4">
                {order.status === "Reached Nearby" && (
                  <div className="mb-3">
                    <h3 className="text-xs font-bold text-gray-700 mb-2.5">Delivery Proof *</h3>
                    {preview ? (
                      <div className="relative">
                        <img 
                          src={preview} 
                          alt="Delivery proof" 
                          className="w-full h-36 object-cover rounded-lg border border-gray-200"
                        />
                        <button 
                          onClick={() => { setPreview(null); setSelectedFile(null); }}
                          className="absolute top-1.5 right-1.5 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center"
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <label className="block">
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-[#e15a25] transition-colors">
                          <Camera size={28} className="mx-auto text-gray-400 mb-1.5" />
                          <p className="text-gray-500 font-medium text-sm">Tap to take photo</p>
                          <p className="text-[10px] text-gray-400 mt-0.5">Upload tiffin delivery proof</p>
                        </div>
                        <input 
                          type="file" 
                          accept="image/*" 
                          capture="environment"
                          className="hidden" 
                          onChange={handleFileSelect}
                        />
                      </label>
                    )}
                  </div>
                )}
                
                <button
                  onClick={() => updateStatus(statusOrder[currentIndex + 1])}
                  disabled={order.status === "Reached Nearby" && !selectedFile}
                  className="w-full py-3 bg-[#e15a25] text-white font-black rounded-lg hover:bg-[#c94d1e] transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
                >
                  Mark as {statusOrder[currentIndex + 1]}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <h2 className="text-base font-black text-[#0f341d] mb-3">Order Items</h2>
          <div className="space-y-2.5">
            {(order.items || []).map((item, i) => (
              <div key={i} className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-bold text-[#0f341d] text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
                <p className="font-bold text-[#e15a25] text-sm">₹{item.price * item.quantity}</p>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
            <p className="font-bold text-[#0f341d] text-sm">Total</p>
            <p className="text-xl font-black text-[#e15a25]">₹{order.totalAmount}</p>
          </div>
        </div>

        {order.deliveryProof && (
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <h2 className="text-base font-black text-[#0f341d] mb-3">Delivery Proof</h2>
            <img 
              src={order.deliveryProof.imageUrl} 
              alt="Delivery proof"
              className="w-full rounded-lg border border-gray-200"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryOrderDetail;
