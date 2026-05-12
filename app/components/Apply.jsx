"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ApplyPage() {
  const [activeTab, setActiveTab] = useState("seeker");

  const jobSeekerSteps = [
    {
      step: "01",
      title: "Create Account",
      description: "Sign up for free using email or social media accounts",
      details: "No credit card required, basic information only"
    },
    {
      step: "02",
      title: "Build Profile",
      description: "Complete your profile and upload your latest resume",
      details: "Add skills, experience, education, and portfolio links"
    },
    {
      step: "03",
      title: "Discover Opportunities",
      description: "Browse through 1000+ internships and jobs",
      details: "Filter by location, role, duration, and stipend"
    },
    {
      step: "04",
      title: "Apply Instantly",
      description: "Submit applications with just one click",
      details: "Track all your applications in one dashboard"
    },
    {
      step: "05",
      title: "Get Hired",
      description: "Get shortlisted and attend interviews",
      details: "Receive offer letters directly on platform"
    }
  ];

  const employerSteps = [
    {
      step: "01",
      title: "Register Company",
      description: "Create your employer account with company details",
      details: "Verify your company email and get instant access"
    },
    {
      step: "02",
      title: "Post Opportunity",
      description: "List job or internship requirements and benefits",
      details: "Add stipend/salary, duration, skills, and perks"
    },
    {
      step: "03",
      title: "Review Applications",
      description: "Browse through qualified candidate profiles",
      details: "Use filters to find the perfect match"
    },
    {
      step: "04",
      title: "Shortlist & Interview",
      description: "Select top candidates and schedule interviews",
      details: "Conduct virtual or in-person interviews easily"
    },
    {
      step: "05",
      title: "Hire Talent",
      description: "Send offer letters and onboard selected candidates",
      details: "Manage all hires from your employer dashboard"
    }
  ];

  const benefits = [
    {
      title: "Zero Cost",
      description: "Free registration for both job seekers and employers",
      stat: "100%",
      label: "Free Access"
    },
    {
      title: "Quick Response",
      description: "Get responses within 48 hours of application",
      stat: "<48 hrs",
      label: "Avg Response"
    },
    {
      title: "Verified Opportunities",
      description: "All jobs and internships are verified by our team",
      stat: "1000+",
      label: "Live Openings"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Engineer",
      company: "Google",
      text: "Found my dream internship through this platform. The process was seamless and transparent.",
      rating: 5
    },
    {
      name: "Amit Kumar",
      role: "HR Manager",
      company: "Tech Corp",
      text: "We hired 3 interns last month. Quality candidates and easy hiring process.",
      rating: 5
    }
  ];

  return (
    <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 px-4 py-1.5 rounded-full">
              Simple Process
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-4">
            How to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Apply
            </span>
          </h1>
          
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            A streamlined process designed to connect talent with opportunities 
            efficiently and effectively.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white p-1.5 rounded-full shadow-md border border-gray-200 inline-flex gap-2">
            <button
              onClick={() => setActiveTab("seeker")}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "seeker"
                  ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              For Job Seekers
            </button>
            <button
              onClick={() => setActiveTab("employer")}
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "employer"
                  ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              For Employers
            </button>
          </div>
        </motion.div>

        {/* Steps Section */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-20"
        >
          {(activeTab === "seeker" ? jobSeekerSteps : employerSteps).map((item, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="bg-white rounded-2xl p-6 h-full border border-gray-200 hover:border-blue-200 hover:shadow-xl transition-all duration-300">
                {/* Step Number */}
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-4">
                  {item.step}
                </div>
                
                {/* Connector Line (except last) */}
                {index < 4 && (
                  <div className="hidden lg:block absolute top-1/3 -right-3 w-6 h-px bg-gradient-to-r from-blue-300 to-transparent" />
                )}
                
                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {item.description}
                </p>
                <p className="text-xs text-blue-600 font-medium">
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Why Choose Our Platform?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join thousands of successful candidates and employers who trust our process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-8 text-center border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg"
              >
                <div className="text-4xl font-bold text-blue-600 mb-3">
                  {benefit.stat}
                </div>
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  {benefit.label}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-10 text-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">
                Trusted by thousands
              </h3>
              <p className="text-blue-100">
                Real success stories from our community
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                  </div>
                  <p className="text-white/90 mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-blue-200">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center"
        >
          <div className="bg-white rounded-2xl p-10 shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Ready to start your journey?
            </h3>
            <p className="text-gray-600 mb-6">
              Join our platform today and take the next step in your career
            </p>
            <div className="inline-flex gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300">
                Register as Job Seeker
              </button>
              <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full border-2 border-blue-600 hover:bg-blue-50 transition-all duration-300">
                Post a Job
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-6">
              Free registration • No hidden charges • Verified opportunities
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}