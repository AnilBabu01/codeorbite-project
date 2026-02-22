"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const teamMembers = [
  {
    name: "Lavkesh Raghav",
    role: "Chief Executive Officer (CEO)",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Rahul Da",
    role: "Co-Founder",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Anil Babu",
    role: "Tech Lead",
    image: "https://randomuser.me/api/portraits/men/50.jpg",
  },
  {
    name: "Shivam Gupta",
    role: "Backend Developer",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Team = () => {
  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white py-20 dark:from-gray-900 dark:to-black">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mx-auto mt-16 mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Meet Our Team
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Passionate innovators building scalable and modern digital solutions.
          </p>
        </div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              transition={{ duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 text-center shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl dark:bg-gray-800"
            >
              {/* Profile Image */}
              <div className="relative mx-auto mb-6 h-32 w-32">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 blur-md opacity-60 group-hover:opacity-100 transition duration-500"></div>

                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="relative rounded-full object-cover border-4 border-white dark:border-gray-800"
                />
              </div>

              {/* Name */}
              <h3 className="mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                {member.name}
              </h3>

              {/* Role */}
              <p className="mb-4 text-sm font-medium text-indigo-600">
                {member.role}
              </p>

              {/* Social Icons */}
              <div className="flex justify-center gap-4 opacity-0 transition duration-300 group-hover:opacity-100">
                <a href="#" className="text-gray-500 hover:text-indigo-600">
                  <FaLinkedin size={18} />
                </a>
                <a href="#" className="text-gray-500 hover:text-indigo-600">
                  <FaGithub size={18} />
                </a>
                <a href="#" className="text-gray-500 hover:text-indigo-600">
                  <FaTwitter size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
