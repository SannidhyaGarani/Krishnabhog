
import React from "react";
import { motion } from "framer-motion";

const Settings = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 mt-2">Manage your Krishna Bhog dashboard settings</p>
      </motion.div>

      <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-slate-200 shadow-lg p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Coming Soon</h2>
        <p className="text-slate-500">
          Settings page is under construction. Check back soon!
        </p>
      </div>
    </div>
  );
};

export default Settings;
