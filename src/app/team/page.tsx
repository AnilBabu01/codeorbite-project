"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const teamMembers = [
  {
    name: "Lavkesh Raghav",
    role: "Chief Executive Officer",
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

const Team = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden pt-30">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-600 rounded-full blur-3xl opacity-30"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Our Creative Team
          </h2>
          <p className="text-gray-400">
            We build powerful digital products with creativity and precision.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="relative group"
            >
              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 blur opacity-30 group-hover:opacity-70 transition duration-500"></div>

              {/* Card */}
              <div className="relative rounded-3xl p-6 bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl overflow-hidden">
                
                {/* Profile Image */}
                <div className="relative w-28 h-28 mx-auto mb-5">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 blur-lg opacity-60"
                  ></motion.div>

                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="rounded-full object-cover border-4 border-white/20"
                  />
                </div>

                {/* Info */}
                <h3 className="text-lg font-semibold text-center">
                  {member.name}
                </h3>
                <p className="text-sm text-indigo-400 text-center mb-6">
                  {member.role}
                </p>

                {/* Social Panel */}
                <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition duration-500 bg-gradient-to-r from-indigo-500 to-purple-600 p-4 flex justify-center gap-6 rounded-b-3xl">
                  <a href="#" className="hover:scale-125 transition">
                    <FaLinkedin />
                  </a>
                  <a href="#" className="hover:scale-125 transition">
                    <FaGithub />
                  </a>
                  <a href="#" className="hover:scale-125 transition">
                    <FaTwitter />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;