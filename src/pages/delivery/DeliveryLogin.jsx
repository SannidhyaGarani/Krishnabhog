
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../components/Firebase";
import { doc, getDoc, query, collection, where, getDocs } from "firebase/firestore";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, Phone, Mail, Lock } from "lucide-react";
import { useAuth } from "../../components/useAuth";

const DeliveryLogin = () => {
  const { user, loading: authLoading, userRole } = useAuth();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState("email");
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && user) {
      if (userRole === "delivery") {
        navigate("/delivery");
      }
    }
  }, [user, authLoading, navigate, userRole]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
      const userId = userCredential.user.uid;
      
      // Try to find partner by doc ID first
      let userDoc = await getDoc(doc(db, "deliveryPartners", userId));
      let partnerData = userDoc.data();
      
      // If not found, try to find by uid field
      if (!userDoc.exists()) {
        const q = query(collection(db, "deliveryPartners"), where("uid", "==", userId));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          partnerData = querySnapshot.docs[0].data();
        } else {
          await auth.signOut();
          throw new Error("Not a delivery partner");
        }
      }
      
      if (partnerData.role !== "delivery") {
        await auth.signOut();
        throw new Error("Not authorized");
      }

      toast.success("Welcome back!");
      navigate("/delivery");
    } catch (error) {
      toast.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f341d] to-[#0a2314] p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[24px] shadow-xl p-6"
      >
        <div className="text-center mb-7">
          <div className="w-16 h-16 bg-[#e15a25] rounded-[20px] flex items-center justify-center mx-auto mb-3 shadow-md">
            <Truck size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-black text-[#0f341d]">Krishna Bhog Delivery</h1>
          <p className="text-gray-500 font-medium mt-1.5 text-sm">Sign in to your partner account</p>
        </div>

        <div className="flex mb-4 bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setLoginMethod("email")}
            className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all ${
              loginMethod === "email" ? "bg-white shadow text-[#0f341d]" : "text-gray-500"
            }`}
          >
            <Mail size={16} className="inline mr-1.5" />
            Email
          </button>
          <button
            onClick={() => setLoginMethod("phone")}
            className={`flex-1 py-2.5 rounded-lg font-bold text-sm transition-all ${
              loginMethod === "phone" ? "bg-white shadow text-[#0f341d]" : "text-gray-500"
            }`}
          >
            <Phone size={16} className="inline mr-1.5" />
            Phone
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-1.5">
              {loginMethod === "email" ? "Email Address" : "Phone Number"}
            </label>
            <input
              type={loginMethod === "email" ? "email" : "tel"}
              placeholder={loginMethod === "email" ? "partner@krishnabhog.com" : "+91 9876543210"}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none text-sm"
              {...register("email", { required: "This field is required" })}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0f341d] mb-1.5">Password</label>
            <div className="relative">
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e15a25] focus:ring-2 focus:ring-[#e15a25]/20 outline-none text-sm pr-10"
                {...register("password", { required: "Password is required" })}
              />
              <Lock size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1.5">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#e15a25] text-white font-black rounded-xl hover:bg-[#c94d1e] transition-all transform active:scale-95 shadow-md shadow-[#e15a25]/30 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <ShieldCheck size={18} />
                Sign In
              </>
            )}
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-6">
          Contact admin if you don't have access
        </p>
      </motion.div>
    </div>
  );
};

export default DeliveryLogin;
