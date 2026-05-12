"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ClientsSection() {
  const companies = [
    { name: "TCS", category: "IT Services" },
    { name: "Infosys", category: "IT Services" },
    { name: "Wipro", category: "IT Services" },
    { name: "HCL", category: "IT Services" },
    { name: "Tech Mahindra", category: "IT Services" },
    { name: "Accenture", category: "Consulting" },
    { name: "Capgemini", category: "IT Services" },
    { name: "Cognizant", category: "IT Services" },
    { name: "Amazon", category: "E-commerce" },
    { name: "Flipkart", category: "E-commerce" },
    { name: "Google", category: "Technology" },
    { name: "Microsoft", category: "Technology" },
    { name: "Paytm", category: "Fintech" },
    { name: "Zoho", category: "SaaS" },
    { name: "Byju's", category: "EdTech" },
    { name: "Deloitte", category: "Consulting" },
    { name: "EY", category: "Consulting" },
    { name: "KPMG", category: "Consulting" },
    { name: "IBM", category: "Technology" },
    { name: "L&T", category: "Engineering" }
  ];

  const [isPaused, setIsPaused] = useState(false);

  // Group companies for grid display
  const topCompanies = companies.slice(0, 8);
  const otherCompanies = companies.slice(8);

  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/20">
              Trusted Partners
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Clients</span>
          </h2>
          
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
            Join 500+ leading companies that trust us for their talent acquisition needs
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {[
            { label: "Active Companies", value: "500+", icon: "🏢" },
            { label: "Successful Hires", value: "10,000+", icon: "🎯" },
            { label: "Industries Covered", value: "25+", icon: "🌍" },
            { label: "Retention Rate", value: "95%", icon: "⭐" }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="text-3xl mb-2 opacity-50">{stat.icon}</div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Featured Companies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-white mb-2">
              Industry Leaders Trust Us
            </h3>
            <p className="text-gray-400">
              Partnering with the world's most innovative companies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {topCompanies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative"
              >
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:border-blue-500/50 transition-all duration-300">
                  <div className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {company.name}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">
                    {company.category}
                  </div>
                  
                  {/* Hover Effect Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600/0 via-blue-500/0 to-blue-600/0 group-hover:via-blue-500/10 transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Marquee Ticker Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-white mb-2">
              And Many More...
            </h3>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto" />
          </div>

          <div 
            className="relative w-full overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div 
              className={`flex gap-4 ${isPaused ? '' : 'animate-scroll'}`}
              style={{ width: 'max-content' }}
            >
              {/* First Row */}
              <div className="flex gap-4">
                {[...otherCompanies, ...otherCompanies].map((company, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 bg-white/5 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/10 hover:border-blue-500/50 transition-all duration-300"
                  >
                    <span className="text-gray-300 font-medium whitespace-nowrap">
                      {company.name}
                    </span>
                    <span className="text-xs text-gray-600 ml-2">
                      {company.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-full px-6 py-3 border border-white/10">
            <span className="text-yellow-500 text-lg">★</span>
            <span className="text-white font-semibold">4.9/5</span>
            <span className="text-gray-400 text-sm">Trust Score from 500+ Clients</span>
          </div>
        </motion.div>

      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
          width: max-content;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .bg-grid-white\/\[0\.02\] {
          background-image: linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px);
        }
      `}</style>
    </section>
  );
}