"use client";

import { motion } from "framer-motion";
import featuresData from "./featuresData";

const Features = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-black text-white">
      {/* 🔵 Animated Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-3xl top-[-100px] left-[-100px]" />
        <div className="absolute w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />
      </div>

      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Our Tech Stack
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Cutting-edge tools & technologies we use to build lightning-fast,
            scalable, and secure applications.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuresData.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ scale: 1.05 }}
              className="group relative p-[1px] rounded-3xl bg-gradient-to-br from-blue-500/40 to-purple-600/40"
            >
              {/* Glass Card */}
              <div className="relative h-full rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 transition-all duration-500 group-hover:bg-white/10">
                
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl" />

                {/* Icon */}
                <div className="relative mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-3xl shadow-lg group-hover:rotate-6 transition duration-500">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold mb-4 group-hover:text-blue-400 transition">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed text-sm">
                  {feature.paragraph}
                </p>

                {/* Bottom Line Animation */}
                <div className="mt-6 h-[2px] w-0 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;