"use client";

import { motion } from "framer-motion";

export default function FeaturesSection() {
  const features = [
    {
      title: "Live Internships",
      description: "Work on real industry projects and build a strong portfolio that stands out to employers.",
      highlight: "Real-World Experience",
      stats: "500+",
      statsLabel: "Internships Completed"
    },
    {
      title: "Real Projects",
      description: "Hands-on experience solving actual business problems with modern tools and technologies.",
      highlight: "Portfolio Ready",
      stats: "50+",
      statsLabel: "Live Projects"
    },
    {
      title: "Expert Mentorship",
      description: "Learn directly from industry professionals who have 10+ years of experience in their fields.",
      highlight: "1-on-1 Guidance",
      stats: "25+",
      statsLabel: "Industry Experts"
    },
    {
      title: "Verified Certificates",
      description: "Industry-recognized certificates that add credibility to your resume and LinkedIn profile.",
      highlight: "Blockchain Verified",
      stats: "100%",
      statsLabel: "Recognition Rate"
    },
    {
      title: "Placement Support",
      description: "Dedicated assistance with resume building, interview prep, and direct company referrals.",
      highlight: "90% Success Rate",
      stats: "200+",
      statsLabel: "Hiring Partners"
    },
    {
      title: "Strong Community",
      description: "Join 5000+ ambitious learners, collaborate on projects, and grow your professional network.",
      highlight: "Active Network",
      stats: "24/7",
      statsLabel: "Community Support"
    }
  ];

  return (
    <section className="bg-gradient-to-br from-slate-50 via-white to-blue-50/30 py-28 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-200/20 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-blue-500" />
            <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
              What Makes Us Different
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-blue-500" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Us?
            </span>
          </h2>
          
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            We bridge the gap between academic learning and industry requirements, 
            helping you build a successful career with practical experience.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative bg-white rounded-2xl p-8 h-full transition-all duration-300 hover:shadow-2xl border border-gray-100 hover:border-blue-200 overflow-hidden">
                
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/30 group-hover:to-blue-50/10 transition-all duration-500" />
                
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Decorative number */}
                <div className="absolute top-6 right-6 text-6xl font-bold text-gray-100/40 group-hover:text-blue-100/40 transition-colors duration-300">
                  {(index + 1).toString().padStart(2, '0')}
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Highlight Badge */}
                  <div className="inline-block mb-5">
                    <span className="text-xs font-semibold tracking-wide text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                      {feature.highlight}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                    {feature.description}
                  </p>

                  {/* Stats Line */}
                  <div className="pt-6 border-t border-gray-100">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-gray-900">
                        {feature.stats}
                      </span>
                      <span className="text-xs text-gray-500 uppercase tracking-wide">
                        {feature.statsLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connecting line effect between cards (optional) */}
              {index < features.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-8 h-px bg-gradient-to-r from-gray-200 to-transparent" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300">
              Start Your Journey Today →
            </button>
            <button className="px-8 py-3 bg-white text-gray-700 font-semibold rounded-full border border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
              View Success Stories
            </button>
          </div>
          
          <p className="text-sm text-gray-500 mt-6">
            ⚡ Limited spots available for the upcoming batch
          </p>
        </motion.div>

      </div>
    </section>
  );
}