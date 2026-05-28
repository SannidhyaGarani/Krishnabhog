import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Leaf } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Verified Patron",
    rating: 5,
    review: "The absolute benchmark for authentic, home-style culinary excellence. Every meal is distinctively fresh, remarkably balanced, and consistently punctual.",
    avatar: "RS"
  },
  {
    name: "Neha Jain",
    role: "Verified Patron",
    rating: 5,
    review: "Impeccably clean packaging paired with pristine flavors. It carries the distinct warmth of home cooking without being overly heavy or greasy.",
    avatar: "NJ"
  },
  {
    name: "Ankit Verma",
    role: "Verified Patron",
    rating: 5,
    review: "Exceptional culinary standard at a value that defies belief. Finding meals prepared with this level of premium care on a daily routine is a true luxury.",
    avatar: "AV"
  },
];

const TestimonialSection = () => {
  // Stagger wrapper configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.215, 0.610, 0.355, 1.0] } 
    }
  };

  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Editorial Watermark Detail */}
      <div className="absolute top-0 right-10 text-[100px] md:text-[140px] font-black text-gray-50/[0.6] pointer-events-none select-none tracking-tighter italic">
        Reviews
      </div>

      <div className="max-w-[1450px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* SECTION HEADER: Matched exactly to the bottom decoration of image_af40e1.png */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="flex items-center justify-center gap-4 text-[#0f341d]">
            <Leaf className="w-5 h-5 text-[#e15a25] transform -rotate-45 fill-current/10" />
            <h2 className="text-2xl md:text-3xl font-black tracking-widest uppercase text-[#0f341d] font-mono">
              What Our Customers Say
            </h2>
            <Leaf className="w-5 h-5 text-[#e15a25] transform rotate-45 scale-x-[-1] fill-current/10" />
          </div>
          
          <div className="w-12 h-[1px] bg-[#e15a25]/30 mt-4 mb-3" />
          <p className="text-gray-400 text-xs uppercase tracking-[0.2em] font-medium">
            Trusted by 500+ happy patrons across the region
          </p>
        </motion.div>

        {/* TESTIMONIAL STRUCTURAL GRID */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto"
        >
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_10px_40px_rgba(15,52,29,0.015)] hover:shadow-[0_25px_60px_rgba(15,52,29,0.05)] hover:border-[#0f341d]/10 transition-all duration-500 flex flex-col justify-between relative"
            >
              {/* Elegant Faded Structural Quote Mark Placement */}
              <div className="absolute top-6 right-8 text-gray-100 pointer-events-none group-hover:text-[#e15a25]/5 transition-colors duration-500">
                <Quote size={40} fill="currentColor" className="text-current" />
              </div>

              <div className="relative z-10">
                {/* Rating Configuration block */}
                <div className="flex gap-0.5 mb-6">
                  {[...Array(item.rating)].map((_, j) => (
                    <Star key={j} size={13} fill="#e15a25" className="text-[#e15a25]" />
                  ))}
                </div>

                {/* Main Body Review Text */}
                <p className="text-[#0f341d]/80 font-medium text-[14px] leading-relaxed tracking-wide mb-8">
                  "{item.review}"
                </p>
              </div>

              {/* Patron Profile Meta Area */}
              <div className="flex items-center gap-3.5 border-t border-gray-50 pt-5 mt-auto relative z-10">
                {/* Minimalist Crest Letter Monogram */}
                <div className="w-11 h-11 rounded-xl bg-[#fdf7ef] border border-orange-100/40 flex items-center justify-center text-[#e15a25] font-bold text-xs tracking-wider shadow-inner group-hover:bg-[#0f341d] group-hover:text-white group-hover:border-transparent transition-all duration-500">
                  {item.avatar}
                </div>
                
                <div className="flex flex-col">
                  <h4 className="font-bold text-[#0f341d] text-sm tracking-wide transition-colors duration-300 group-hover:text-[#e15a25]">
                    {item.name}
                  </h4>
                  <span className="text-[11px] font-semibold text-gray-400 tracking-wider uppercase mt-0.5">
                    {item.role}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default TestimonialSection;