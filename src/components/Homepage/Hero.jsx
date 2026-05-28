import React from "react";
import { ArrowRight, Menu, ShieldCheck, Truck, Sparkles, Heart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[700px] lg:min-h-[85vh] bg-[#fdf7ef] flex flex-col justify-between overflow-hidden">
      
      {/* MAIN HERO CONTENT BLOCK */}
      <div className="relative w-full flex-grow flex items-center">
        {/* Background Image Wrapper (Maintained exactly from your original code) */}
        <div 
          className="absolute inset-0 z-0 opacity-90 lg:opacity-90 bg-no-repeat bg-right lg:bg-center"
          style={{ 
            backgroundImage: "url('/img/ab.png')",
            backgroundSize: "100% auto"
          }}
        ></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#fdf7ef] via-[#fdf7ef]/85 to-transparent" />

        {/* Decorative Glows */}
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-orange-200/20 blur-[120px] rounded-full pointer-events-none"></div>

        {/* Increased top padding guarantees no overlap with a fixed/sticky global header */}
        <div className="relative z-10 max-w-[1450px] mx-auto px-6 lg:px-12 pt-36 md:pt-40 lg:pt-44 pb-8 w-full">
          <div className="grid lg:grid-cols-2 items-center gap-8">

            {/* LEFT SIDE: PREMIUM COMPACT CONTENT */}
            <div className="max-w-[620px] flex flex-col justify-center">
              
              {/* Premium Mini-Badge */}
              <div className="self-start inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#809975]/40 bg-white/70 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                <p className="text-[11px] md:text-xs font-bold tracking-[0.15em] text-[#0f341d] uppercase">
                  Fresh <span className="text-orange-400 mx-1">•</span> Hygienic <span className="text-orange-400 mx-1">•</span> Homely
                </p>
              </div>

              {/* Tighter Typography Layout */}
              <h1 className="mt-5 text-[40px] md:text-[62px] lg:text-[68px] leading-[1.08] font-extrabold tracking-tight text-[#0f341d]" style={{ fontFamily: "'Playfair Display', serif" }}>
  Ghar Jaisa Swaad,
  <br />
  <span className="text-[#e15a25]">Har Din,</span>
  <br />
  <span className="inline-flex items-center gap-2.5">
    Har Meal.
    {/* Compact Orange Heart Vector */}
    <svg className="w-8 h-8 md:w-11 md:h-11 text-[#e15a25] inline-block animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" fillOpacity="0.1" />
    </svg>
  </span>
</h1>
              {/* Compact Description */}
              <p className="mt-4 max-w-[440px] text-[15px] md:text-[17px] leading-relaxed text-gray-600 font-medium">
                Freshly prepared, hygienic meals made with love & care.
              </p>

              {/* Premium Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                {/* Premium WhatsApp Button */}
                <button className="w-full sm:w-auto group flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#075e54] text-white font-bold text-base shadow-[0_10px_25px_-5px_rgba(7,94,84,0.3)] hover:bg-[#0b4d45] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.6.95 3.488 1.451 5.42 1.452 5.434 0 9.852-4.416 9.855-9.85.002-2.633-1.022-5.101-2.884-6.964C17.177 1.83 14.701.803 12.01.803c-5.438 0-9.854 4.417-9.858 9.853-.002 1.948.51 3.85 1.482 5.471L2.65 21.53l5.307-1.393z"/>
                  </svg>
                  <span>Order on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition duration-300" />
                </button>

                {/* Premium View Menu Button */}
                <button className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-gray-200 text-gray-800 font-bold text-base hover:bg-gray-50 hover:border-gray-300 shadow-sm transition-all duration-300">
                  <Menu className="w-4 h-4 text-[#e15a25]" />
                  <span>View Menu</span>
                </button>
              </div>

              {/* Minimalist Micro-feature Badges */}
              <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 max-w-[550px]">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-700 bg-white/40 px-3 py-1.5 rounded-lg border border-white/30 backdrop-blur-sm">
                  <ShieldCheck className="w-4 h-4 text-[#0f341d]" />
                  <span>Hygienic Kitchen</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-700 bg-white/40 px-3 py-1.5 rounded-lg border border-white/30 backdrop-blur-sm">
                  <Truck className="w-4 h-4 text-[#0f341d]" />
                  <span>On Time Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-700 bg-white/40 px-3 py-1.5 rounded-lg border border-white/30 backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 text-[#0f341d]" />
                  <span>No Preservatives</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-700 bg-white/40 px-3 py-1.5 rounded-lg border border-white/30 backdrop-blur-sm">
                  <Heart className="w-4 h-4 text-[#0f341d]" />
                  <span>Made With Love</span>
                </div>
              </div>

            </div>

            {/* RIGHT SIDE (Preserved background structure layout) */}
            <div className="hidden lg:block h-full min-h-[380px]"></div>
          </div>
        </div>
      </div>

      {/* PREMIUM CONTAINED BOX BOTTOM BAR (100% same as image_ad0604.png) */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pb-6 lg:pb-8 z-20 mt-auto">
        <div className="max-w-[1400px] mx-auto bg-[#0f341d] rounded-2xl lg:rounded-[28px] p-5 sm:p-6 lg:py-7 lg:px-12 shadow-[0_20px_50px_rgba(15,52,29,0.25)] border border-white/5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-2 items-center">
            
            {/* Feature 1: Daily Fresh */}
            <div className="flex items-center gap-3.5 px-2 md:border-r border-white/10 last:border-0 h-10">
              {/* Premium Gold Icon Minimal vectors matching image */}
              <svg className="w-6 h-6 text-[#fbc11a] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 8C17 11 15 14 12 14C9 14 7 11 7 8C7 6.5 7.5 4 12 2C16.5 4 17 6.5 17 8Z" opacity="0.3"/>
                <path d="M12 22C6.477 22 2 17.523 2 12C2 10.5 3 7 6 5C5 8 6 12 9 14C12 16 15 15 16 12C17 9 15 6 13 4.5C18 5.5 22 8.5 22 12C22 17.523 17.523 22 12 22Z"/>
              </svg>
              <div>
                <p className="text-[13px] sm:text-sm font-bold text-white tracking-wide leading-tight">Daily Fresh</p>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5 leading-none">Preparation</p>
              </div>
            </div>

            {/* Feature 2: Pure & Quality */}
            <div className="flex items-center gap-3.5 px-2 md:border-r border-white/10 last:border-0 h-10">
              <svg className="w-6 h-6 text-[#fbc11a] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12h18M5 12a7 7 0 0 1 14 0" fill="currentColor" fillOpacity="0.2"/>
                <path d="M12 2v3M12 12V7M9 4l1 2M15 4l-1 2" />
              </svg>
              <div>
                <p className="text-[13px] sm:text-sm font-bold text-white tracking-wide leading-tight">Pure & Quality</p>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5 leading-none">Ingredients</p>
              </div>
            </div>

            {/* Feature 3: Timely Delivery */}
            <div className="flex items-center gap-3.5 px-2 md:border-r border-white/10 last:border-0 h-10">
              <svg className="w-6 h-6 text-[#fbc11a] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="13" r="7" fill="currentColor" fillOpacity="0.2"/>
                <polyline points="12 10 12 13 14 13" />
                <path d="M12 2v2M20 7l-1.5 1.5M4 7l1.5 1.5" />
              </svg>
              <div>
                <p className="text-[13px] sm:text-sm font-bold text-white tracking-wide leading-tight">Timely</p>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5 leading-none">Delivery</p>
              </div>
            </div>

            {/* Feature 4: Happy Customers */}
            <div className="flex items-center gap-3.5 px-2 h-10">
              <svg className="w-6 h-6 text-[#fbc11a] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.2"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round"/>
                <line x1="9" y1="9" x2="9.01" y2="9" strokeLinecap="round" strokeWidth="3"/>
                <line x1="15" y1="9" x2="15.01" y2="9" strokeLinecap="round" strokeWidth="3"/>
              </svg>
              <div>
                <p className="text-[13px] sm:text-sm font-bold text-white tracking-wide leading-tight">Happy Customers</p>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5 leading-none">Everyday</p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;