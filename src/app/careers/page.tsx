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
    <section className="relative bg-gradient-to-b from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-black py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mt-4 font-extrabold text-gray-900 dark:text-white md:text-5xl">
            Join Our Team
          </h2>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 md:text-xl">
            Explore exciting roles and grow with us. Send your resume to{" "}
            <span className="text-indigo-600 dark:text-purple-400 font-semibold">
              codeorbote@gmail.com
            </span>
          </p>
        </motion.div>

        {/* Roles Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((role, index) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-gray-800 p-8 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              {/* Icon */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-purple-700 dark:text-white transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                <FaBriefcase size={20} />
              </div>

              {/* Role Info */}
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300 group-hover:text-indigo-600 dark:group-hover:text-purple-400">
                {role.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">{role.experience}</p>

              {/* Apply Button */}
              <a
                href={`mailto:codeorbote@gmail.com?subject=Job Application&body=Hello,%0D%0A%0D%0AI am interested in applying for the position of ${role.title}. Please find my resume attached.%0D%0A%0D%0AThank you.`}
                className="inline-block rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl"
              >
                Apply Now
              </a>

              {/* Decorative Overlay */}
              <div className="absolute top-0 left-0 -z-10 h-full w-full bg-gradient-to-tr from-indigo-50 to-purple-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:from-gray-700 dark:to-purple-900 rounded-2xl"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Careers;
