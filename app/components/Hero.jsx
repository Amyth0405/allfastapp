"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#06152B] min-h-screen flex items-center">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Badge */}
          {/* <div className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-md">
            🚀 India's Fast Growing Career Platform
          </div> */}

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-black leading-tight text-white">
            Build Your
            <span className="block text-cyan-300">
              Dream Career
            </span>
            With Real Projects
          </h1>

          {/* Description */}
          <p className="mt-7 text-lg text-gray-300 leading-relaxed max-w-xl">
            Founded by{" "}
            <span className="font-bold text-white">
              Sushant Kumar
            </span>
            , AllFastApp helps students and professionals gain
            real-world experience through internships, live projects,
            mentorship, and industry-ready training programs.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              href="/register"
              className="bg-cyan-400 text-[#06152B] px-8 py-4 rounded-2xl font-bold shadow-2xl hover:scale-105 hover:bg-cyan-300 transition-all duration-300"
            >
              Get Started
            </Link>

            <Link
              href="/about"
              className="border border-cyan-300 text-cyan-300 px-8 py-4 rounded-2xl font-semibold hover:bg-cyan-300 hover:text-[#06152B] transition-all duration-300"
            >
              Learn More
            </Link>

          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-6">

            <div>
              <h3 className="text-3xl font-black text-white">
                10K+
              </h3>
              <p className="text-gray-400 mt-1 text-sm">
                Students
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-white">
                500+
              </h3>
              <p className="text-gray-400 mt-1 text-sm">
                Live Projects
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-black text-white">
                100+
              </h3>
              <p className="text-gray-400 mt-1 text-sm">
                Hiring Partners
              </p>
            </div>

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Glow Effect */}
          <div className="absolute w-[380px] h-[380px] bg-cyan-400/20 blur-3xl rounded-full"></div>

          {/* Card */}
          <div className="relative bg-white/10 backdrop-blur-xl border border-white/10 rounded-[35px] p-5 shadow-2xl">

            <div className="relative w-[320px] h-[420px] md:w-[400px] md:h-[520px]">

              <Image
                src="/susant.png"
                alt="Founder Sushant Kumar"
                fill
                priority
                sizes="(max-width: 768px) 320px, 400px"
                className="object-cover rounded-[28px]"
              />

            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white text-[#06152B] px-6 py-4 rounded-2xl shadow-2xl">
              <p className="text-sm font-medium text-gray-500">
                Founder & CEO
              </p>

              <h3 className="text-lg font-black">
                Sushant Kumar
              </h3>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}