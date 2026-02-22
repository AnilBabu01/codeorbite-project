"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// Categories
const categories = ["All", "App", "Web", "AI Agent", "Custom Software"];

// Projects Data
const projects = [
  {
    id: 1,
    title: "Recharge Application",
    category: "App",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    title: "E-commerce Website",
    category: "Web",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    title: "AI Chatbot",
    category: "AI Agent",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    title: "ERP Software",
    category: "Custom Software",
    img: "https://images.unsplash.com/photo-1581091012184-5c1d0b3b1b42?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    title: "Chat App",
    category: "App",
    img: "https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 6,
    title: "School Website",
    category: "Web",
    img: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=400&q=80",
  },
];

const PortfolioPage = () => {
  const [active, setActive] = useState("All");

  const filteredProjects =
    active === "All"
      ? projects
      : projects.filter((item) => item.category === active);

  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white pt-30">
      <div className="container mx-auto px-4">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center text-4xl font-bold mb-12"
        >
          🚀 Our Portfolio
        </motion.h2>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActive(cat)}
              className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                active === cat
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 border-transparent"
                  : "border-gray-500 hover:border-blue-400"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                whileHover={{ y: -10 }}
                className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-lg"
              >
                {/* Image */}
                <div className="relative">
                  <Image
                    src={project.img}
                    alt={project.title}
                    width={400}
                    height={250}
                    className="w-full h-60 object-cover"
                    unoptimized
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition flex flex-col items-center justify-center">
                    <h3 className="text-lg font-semibold mb-3">
                      {project.title}
                    </h3>
                    <Link
                      href="#"
                      className="px-5 py-2 bg-blue-600 rounded-full hover:bg-blue-700"
                    >
                      View Demo
                    </Link>
                  </div>
                </div>

                {/* Bottom Info */}
                <div className="p-5 text-center">
                  <h3 className="text-xl font-semibold">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-300 mt-1">
                    {project.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioPage;