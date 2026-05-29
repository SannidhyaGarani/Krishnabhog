
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { auth, db } from "../../components/Firebase";
import { doc, getDoc } from "firebase/firestore";

const AdminLogin = () => {
  const { login, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const checkAuth = async () => {
      if (!authLoading && user) {
        // Check if user is admin
        const adminDoc = await getDoc(doc(db, "admin", user.uid));
        if (adminDoc.exists()) {
          navigate("/admin");
        }
      }
    };
    checkAuth();
  }, [user, authLoading, navigate]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      
      // Verify admin status after login
      const userDoc = await getDoc(doc(db, "admin", auth.currentUser.uid));
      if (userDoc.exists()) {
        toast.success("Login successful!");
        navigate("/admin");
      } else {
        await auth.signOut();
        toast.error("Not an admin user");
      }
    } catch (error) {
      toast.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FDF8F1] to-[#f3e7d7] p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/50"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#0F5E2F] to-[#168a42] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-[#0F5E2F]/30">
            <span className="text-2xl">🍛</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800">Krishna Bhog</h1>
          <p className="text-slate-500 mt-2">Admin Dashboard Login</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all text-sm"
              placeholder="admin@krishnabhog.com"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F5E2F] focus:ring-2 focus:ring-[#0F5E2F]/20 outline-none transition-all text-sm"
              placeholder="••••••••"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#0F5E2F] to-[#168a42] text-white font-semibold rounded-xl shadow-lg shadow-[#0F5E2F]/30 hover:shadow-[#0F5E2F]/50 hover:-translate-y-1 transition-all disabled:opacity-60 disabled:translate-y-0 disabled:shadow-none"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
