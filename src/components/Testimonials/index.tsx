"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export type Testimonial = {
  id: number;
  name: string;
  designation: string;
  content: string;
  image: string;
  star: number;
};

const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: "Anita Verma",
    designation: "CEO @TechNova Solutions",
    content:
      "Partnering with this IT team has been a game-changer. Their innovative approach, timely delivery, and excellent communication made our project a huge success.",
    image: "/images/testimonials/auth-01.png",
    star: 5,
  },
  {
    id: 2,
    name: "Rohit Malhotra",
    designation: "CTO @CloudEdge Systems",
    content:
      "They transformed our outdated systems into a modern, scalable cloud infrastructure. Exceptional technical skills and attention to detail.",
    image: "/images/testimonials/auth-02.png",
    star: 5,
  },
  {
    id: 3,
    name: "Sofia Khan",
    designation: "Product Manager @NextWave Technologies",
    content:
      "The mobile app they developed exceeded expectations. Smooth UI, bug-free experience, and delivered ahead of schedule.",
    image: "/images/testimonials/auth-03.png",
    star: 4,
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonialData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24 bg-black text-white overflow-hidden">
      
      {/* Glow Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.3),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.3),transparent_40%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
            Client Testimonials
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Real feedback from our happy clients around the world.
          </p>
        </div>

        {/* Slider */}
        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialData[index].id}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -60, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="relative p-[2px] rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"
            >
              {/* Glass Card */}
              <div className="rounded-3xl bg-white/5 backdrop-blur-xl p-10 border border-white/10 shadow-2xl">
                
                {/* Stars */}
                <div className="flex justify-center mb-6">
                  {Array.from({ length: testimonialData[index].star }).map(
                    (_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">
                        ★
                      </span>
                    )
                  )}
                </div>

                {/* Content */}
                <p className="text-center text-lg text-gray-300 leading-relaxed mb-8">
                  "{testimonialData[index].content}"
                </p>

                {/* User */}
                <div className="flex flex-col items-center">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-purple-400 mb-3">
                    <Image
                      src={testimonialData[index].image}
                      alt={testimonialData[index].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h4 className="font-semibold text-lg">
                    {testimonialData[index].name}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {testimonialData[index].designation}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center mt-8 gap-3">
            {testimonialData.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-3 w-3 rounded-full transition-all ${
                  i === index
                    ? "bg-purple-500 w-6"
                    : "bg-gray-600 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;