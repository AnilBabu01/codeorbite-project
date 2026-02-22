"use client";

import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const roles = [
  { title: "Marketing Executive", experience: "1 year experience" },
  { title: "React JS Developer", experience: "0 year experience" },
  { title: "MERN Stack Developer", experience: "2 years experience" },
  { title: "DevOps Engineer", experience: "0 year experience" },
  { title: "Python Developer", experience: "1 year experience" },
  { title: "PHP Developer", experience: "1 year experience" },
  { title: "Flutter Developer", experience: "0 year experience" },
];

const Careers = () => {
  return (
    <section className="relative py-28 bg-black overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-600 opacity-30 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-indigo-600 opacity-30 blur-[120px] rounded-full"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-extrabold text-white">
            🚀 Build Your Future With Us
          </h2>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Join our innovative team and work on exciting real-world projects.
            Send your resume to{" "}
            <span className="text-purple-400 font-semibold">
              codeorbote@gmail.com
            </span>
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {roles.map((role, index) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className="relative group"
            >
              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500 opacity-70 group-hover:opacity-100 blur-sm"></div>

              {/* Card */}
              <div className="relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full flex flex-col justify-between transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]">
                
                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white mb-6 shadow-lg">
                  <FaBriefcase size={20} />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {role.title}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {role.experience}
                  </p>
                </div>

                {/* Button */}
                <a
                  href={`mailto:codeorbote@gmail.com?subject=Application for ${role.title}`}
                  className="relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-semibold text-white rounded-lg group"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-300 group-hover:scale-110"></span>
                  <span className="relative z-10">Apply Now</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-24 text-center"
        >
          <h3 className="text-3xl text-white font-bold mb-4">
            Didn’t find your role?
          </h3>
          <p className="text-gray-400 mb-6">
            We’re always looking for talented people. Send us your resume anyway!
          </p>

          <a
            href="mailto:codeorbote@gmail.com"
            className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-lg hover:scale-105 transition"
          >
            Send Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Careers;