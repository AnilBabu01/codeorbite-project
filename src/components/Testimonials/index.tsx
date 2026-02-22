"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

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

/* ===============================
   Animation Variants (Typed)
================================ */

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const headingVariants: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ===============================
   Component
================================ */

const Testimonials = () => {
  return (
    <section className="relative py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 overflow-hidden">
      
      {/* Background Blur Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-white/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-white/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="container relative z-10 mx-auto px-4">
        
        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-white/80">
            We help businesses scale faster with modern IT solutions.{" "}
            Here&apos;s what our partners say about working with us.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonialData.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-8 text-white shadow-xl transition-all"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {Array.from({ length: item.star }).map((_, index) => (
                  <span key={index} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>

              {/* Content */}
              <p className="mb-6 text-white/90 leading-relaxed">
                {item.content}
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-white/70">{item.designation}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
