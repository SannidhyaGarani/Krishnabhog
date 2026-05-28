import React from 'react';
import { Leaf, Award, Heart, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen bg-[#FAF6F0] selection:bg-[#e15a25]/20">
      
      {/* Editorial Hero */}
      <section className="pt-32 pb-24 px-6 text-center max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 text-[#e15a25] font-bold tracking-[0.4em] uppercase text-[10px]">
            <span className="w-10 h-[1px] bg-[#e15a25]"></span> Our Heritage <span className="w-10 h-[1px] bg-[#e15a25]"></span>
          </div>
          <h1 className="text-5xl md:text-7xl text-[#0f341d] leading-[1.1]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            The Essence of <br /><i>Authentic</i> Home Cooking
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed font-light italic">
            Founded with a passion for preserving the true essence of Indian home cooking. 
            Krishna Bhog brings "Ghar Jaisa Swaad" to those who seek warmth and purity.
          </p>
        </motion.div>
      </section>

      {/* Legacy Grid */}
      <section className="max-w-[1200px] mx-auto px-6 pb-32">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="aspect-[3/4] rounded-[30px] overflow-hidden bg-gray-200">
             <img src="https://images.unsplash.com/photo-1541014741259-df529411b96a?auto=format&fit=crop&q=80&w=800" alt="Kitchen" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-12">
            {[
              { title: "Traditional Recipes", desc: "Age-old family secrets preserved in every preparation." },
              { title: "Hygienic Standards", desc: "Sourced daily, prepared with absolute purity." },
              { title: "Balanced Nutrition", desc: "Portioned for vitality and performance." }
            ].map((pillar, i) => (
              <div key={i} className="group">
                <h3 className="text-xl font-medium text-[#0f341d] mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>{pillar.title}</h3>
                <p className="text-sm text-gray-400 font-light tracking-wide">{pillar.desc}</p>
                <div className="mt-4 w-12 h-[1px] bg-[#e15a25] group-hover:w-20 transition-all"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Statement */}
      <section className="bg-[#0f341d] py-24 px-6 text-white text-center">
        <div className="max-w-3xl mx-auto space-y-12">
          <Leaf className="mx-auto text-[#e15a25]" />
          <h2 className="text-3xl md:text-5xl font-light leading-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
            "Food is not just nourishment, it is a connection to our roots."
          </h2>
          <div className="flex justify-center gap-12 pt-8">
            <div className="flex flex-col items-center gap-2">
              <Heart size={20} className="text-[#e15a25]" />
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-60">Made With Love</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Award size={20} className="text-[#e15a25]" />
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-60">Indore's Choice</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;