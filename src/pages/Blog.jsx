import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Leaf } from 'lucide-react';

const blogPosts = [
  {
    title: "The Art of Slow-Cooking: Why Heritage Matters",
    category: "Culinary Wisdom",
    date: "May 28, 2026",
    excerpt: "Exploring the traditional methods behind our signature dal and why time is the secret ingredient.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Seasonal Eating: A Guide to Indore's Produce",
    category: "Nutrition",
    date: "May 22, 2026",
    excerpt: "Aligning your daily intake with nature’s cycle to ensure peak performance and vitality.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Behind the Scenes: Our Kitchen Studio",
    category: "The Krishna Bhog Way",
    date: "May 15, 2026",
    excerpt: "A look inside the rigorous hygiene and care that goes into every box we deliver.",
    image: "https://images.unsplash.com/photo-1577219491135-ce1011409f56?auto=format&fit=crop&q=80&w=800"
  }
];

const BlogPage = () => {
  return (
    <section className="min-h-screen bg-[#FAF6F0] py-24 px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header Section */}
        <div className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 text-[#e15a25] font-bold tracking-[0.3em] uppercase text-[10px] mb-6">
            <Leaf className="w-3 h-3" /> The Journal
          </div>
          <h1 className="text-4xl md:text-6xl text-[#0f341d]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Reflections & Recipes
          </h1>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-[30px] p-6 border border-gray-100 shadow-[0_20px_50px_rgba(15,52,29,0.03)] hover:shadow-[0_20px_50px_rgba(15,52,29,0.08)] transition-all duration-500"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                </div>
                
                <h3 className="text-xl text-[#0f341d] font-medium leading-snug group-hover:text-[#e15a25] transition-colors" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {post.title}
                </h3>
                
                <p className="text-sm text-gray-500 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="pt-4">
                  <a href="#" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0f341d]">
                    Read Article <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPage;