"use client"; // Required for Framer Motion

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Projects data
const projects = [
  {
    id: 1,
    title: "Recharge Application",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
    demoLink: "#",
  },
  {
    id: 2,
    title: "E-commerce Application",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
    demoLink: "#",
  },
  {
    id: 3,
    title: "Real Estate Application",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
    demoLink: "#",
  },
  {
    id: 4,
    title: "Home Service Provider App",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
    demoLink: "#",
  },
  {
    id: 5,
    title: "Chatting Application",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
    demoLink: "#",
  },
  {
    id: 6,
    title: "School ERP",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
    demoLink: "#",
  },
  {
    id: 7,
    title: "College ERP",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
    demoLink: "#",
  },
  {
    id: 8,
    title: "Hospital Management Project",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=400&q=80",
    demoLink: "#",
  },
];

const PortfolioPage = () => {
  return (
    <section className="relative z-10 bg-white py-20 md:py-28 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center text-4xl font-bold text-black dark:text-white"
        >
          Our Portfolio
        </motion.h2>

        {/* Projects Grid */}
        <div className="-mx-4 flex flex-wrap">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="mb-8 w-full px-4 sm:w-1/2 lg:w-1/3"
            >
              {/* Card with hover animation */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="overflow-hidden rounded-lg bg-gray-50 shadow-md transition-shadow duration-300 hover:shadow-xl dark:bg-gray-800"
              >
                <Image
                  src={project.img}
                  alt={project.title}
                  width={400}
                  height={250}
                  className="w-full object-cover"
                  unoptimized
                />
                <div className="p-5 text-center">
                  <h3 className="mb-3 text-xl font-semibold text-black dark:text-white">
                    {project.title}
                  </h3>
                  <Link
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded bg-blue-600 px-6 py-2 text-white transition-colors duration-300 hover:bg-blue-700"
                  >
                    View Demo
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioPage;
