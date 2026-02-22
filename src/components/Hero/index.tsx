"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
  const phoneNumber = "917505786956";
  const message = "Hello, I have a query about your SaaS Software.";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <section className="relative overflow-hidden bg-black text-white">
      
      {/* 🌈 Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-200px] h-[500px] w-[500px] rounded-full bg-purple-600 opacity-30 blur-3xl"></div>
        <div className="absolute bottom-[-200px] right-[-200px] h-[500px] w-[500px] rounded-full bg-blue-600 opacity-30 blur-3xl"></div>
      </div>

      <div className="container py-20 lg:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-6 inline-block rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
              🔥 Trusted by 500+ Clients
            </span>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl xl:text-6xl">
              We Build
              <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Scalable SaaS Products
              </span>
              That Users Love ❤️
            </h1>

            <p className="mb-8 max-w-lg text-lg text-gray-300">
              From idea to launch, we craft high-performance apps,
              stunning UI/UX, and powerful backend systems to help
              your business grow exponentially.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">
              <Link
                href={whatsappUrl}
                target="_blank"
                className="rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 font-semibold shadow-lg transition hover:scale-105"
              >
                🚀 Start Project
              </Link>

              <Link
                href="/portfolio"
                className="rounded-xl border border-white/30 px-8 py-4 font-semibold backdrop-blur-md hover:bg-white/10"
              >
                View Work
              </Link>
            </div>

            {/* STATS */}
            <div className="mt-12 flex gap-10">
              {[
                { number: "500+", label: "Projects" },
                { number: "10+", label: "Years" },
                { number: "24/7", label: "Support" },
              ].map((item, i) => (
                <div key={i}>
                  <h3 className="text-3xl font-bold text-white">
                    {item.number}
                  </h3>
                  <p className="text-sm text-gray-400">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-[500px]"
          >
            {/* MAIN CARD */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">

              <h3 className="mb-6 text-xl font-semibold">
                📊 SaaS Growth Dashboard
              </h3>

              {/* METRICS */}
              <div className="space-y-5">
                {[
                  { label: "Users Growth", value: "92%" },
                  { label: "Performance", value: "97%" },
                  { label: "Conversion", value: "85%" },
                  { label: "Retention", value: "89%" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{item.label}</span>
                      <span>{item.value}</span>
                    </div>

                    <div className="h-2 w-full rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: item.value }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                        className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FLOATING BADGES */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-6 -left-6 rounded-xl bg-white/10 px-4 py-2 text-sm backdrop-blur-md"
            >
              ⚡ Fast Delivery
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-6 -right-6 rounded-xl bg-white/10 px-4 py-2 text-sm backdrop-blur-md"
            >
              ⭐ 5.0 Rating
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;