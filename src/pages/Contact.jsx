import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, Send, Instagram, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#FAF6F0] py-24 px-6 lg:px-12 selection:bg-[#e15a25]/20">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Editorial Header */}
        <div className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 text-[#e15a25] font-bold tracking-[0.3em] uppercase text-[10px] mb-6">
            <span className="w-8 h-[1px] bg-[#e15a25]"></span> Concierge Services
          </div>
          <h1 className="text-5xl md:text-7xl text-[#0f341d] leading-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Let's Start a Conversation
          </h1>
        </div>

        <div className="grid lg:grid-cols-5 gap-16 items-start">
          
          {/* Left: Contact Info - Editorial Style */}
          <div className="lg:col-span-2 space-y-12">
            {[
              { icon: <Phone size={20} />, label: "Call Us", val: "+91 98930 37937", sub: "10 AM – 10 PM" },
              { icon: <MessageSquare size={20} />, label: "WhatsApp", val: "98930 37937", sub: "Instant Support" },
              { icon: <MapPin size={20} />, label: "Kitchen Studio", val: "Rajwada, Indore", sub: "Pure & Hygienic" },
              { icon: <Clock size={20} />, label: "Hours", val: "12pm–3pm | 7pm–10pm", sub: "Mon – Sat" }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="text-[#e15a25] mt-1">{item.icon}</div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0f341d]/40 mb-1">{item.label}</p>
                  <p className="text-lg font-medium text-[#0f341d]">{item.val}</p>
                  <p className="text-[10px] font-bold text-[#e15a25] uppercase tracking-wider">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Form - Premium Card Style */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-3 bg-white p-10 md:p-16 rounded-[40px] border border-gray-100 shadow-[0_20px_50px_rgba(15,52,29,0.05)]"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-gray-200 py-3 text-sm font-medium outline-none focus:border-[#e15a25] transition-colors" />
                <input type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-gray-200 py-3 text-sm font-medium outline-none focus:border-[#e15a25] transition-colors" />
              </div>
              <select className="w-full bg-transparent border-b border-gray-200 py-3 text-sm font-medium outline-none focus:border-[#e15a25] transition-colors">
                <option>Daily Meal Subscription</option>
                <option>Corporate Catering</option>
              </select>
              <textarea rows="4" placeholder="Your Message" className="w-full bg-transparent border-b border-gray-200 py-3 text-sm font-medium outline-none focus:border-[#e15a25] transition-colors resize-none"></textarea>
              
              <button className="flex items-center gap-3 bg-[#0f341d] text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#e15a25] transition-all">
                <Send size={14} /> Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;