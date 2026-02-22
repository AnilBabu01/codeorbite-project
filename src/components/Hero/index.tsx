"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
  const phoneNumber = "917505786956";
  const message = "Hello, I have a query about your SaaS Software.";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden bg-white pt-[120px] pb-20 dark:bg-gray-dark md:pt-[150px] md:pb-[120px] xl:pt-[180px] xl:pb-[160px]"
    >
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEFT SIDE CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-6 rounded-full bg-gradient-to-r from-primary to-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-md"
            >
              🚀 #1 Software Development Company
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-6 text-4xl font-extrabold leading-tight text-black dark:text-white sm:text-5xl xl:text-6xl"
            >
              Building Digital Products
              <br />
              <span className="bg-gradient-to-r from-primary via-blue-500 to-purple-500 bg-clip-text text-transparent">
                That Drive Real Growth
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mb-8 max-w-lg text-lg text-body-color dark:text-body-color-dark"
            >
              We design and develop high-performance websites, mobile apps,
              and SaaS platforms that help businesses scale faster and smarter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href={whatsappUrl}
                target="_blank"
                className="rounded-xl bg-primary px-8 py-4 font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-primary/90"
              >
                💬 Start a Project
              </Link>

              <Link
                href="/portfolio"
                className="rounded-xl border-2 border-primary px-8 py-4 font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                View Portfolio
              </Link>
            </motion.div>

            {/* STATS WITH ANIMATION */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 flex gap-10"
            >
              {[
                { number: "500+", label: "Projects Completed" },
                { number: "10+", label: "Years Experience" },
                { number: "24/7", label: "Support" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <h3 className="text-3xl font-bold text-primary">
                    {stat.number}
                  </h3>
                  <p className="text-sm text-body-color dark:text-body-color-dark">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE CARD */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[520px]"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="rounded-3xl bg-white p-8 shadow-2xl dark:bg-white/10 backdrop-blur-lg border border-gray-100 dark:border-white/20"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-bold text-black dark:text-white">
                  Project Analytics
                </h3>
                <span className="text-sm text-green-500 font-semibold">
                  +32% Growth
                </span>
              </div>

              {/* Animated Progress Bars */}
              {[
                { label: "UI/UX Design", width: "95%", color: "bg-primary" },
                { label: "Development", width: "90%", color: "bg-blue-500" },
                { label: "Deployment", width: "85%", color: "bg-purple-500" },
                { label: "DevOps", width: "88%", color: "bg-purple-500" },
              ].map((item, i) => (
                <div key={i} className="mb-6">
                  <div className="mb-2 flex justify-between text-sm">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.width}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: item.width }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                      className={`h-2 rounded-full ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Floating Cards Animation */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-8 -left-8 rounded-2xl bg-primary/10 px-6 py-4 shadow-lg backdrop-blur-md"
            >
              🚀 Fast Delivery
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-8 -right-8 rounded-2xl bg-blue-500/10 px-6 py-4 shadow-lg backdrop-blur-md"
            >
              ⭐ 5 Star Rating
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
