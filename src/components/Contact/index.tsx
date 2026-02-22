"use client";

import { motion, Variants } from "framer-motion";
import NewsLatterBox from "./NewsLatterBox";

/**
 * Correctly typed animation variants
 */
const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: custom,
      ease: "easeOut",
    },
  }),
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20 dark:from-gray-900 dark:via-gray-950 dark:to-black"
    >
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="mb-4 mt-3 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Let’s Work Together
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Have a project in mind or need help? Send us a message and our team
            will respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeUp}
              custom={0.2}
              className="rounded-2xl bg-white/70 p-8 shadow-xl backdrop-blur-lg dark:bg-white/5"
            >
              <form className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Name */}
                  <motion.div
                    variants={fadeUp}
                    custom={0.3}
                    className="relative"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="peer w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-900 placeholder-transparent focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:text-white"
                    />
                    <label className="absolute left-4 -top-2 bg-white px-1 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-indigo-500 dark:bg-gray-900">
                      Your Name
                    </label>
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    variants={fadeUp}
                    custom={0.4}
                    className="relative"
                  >
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      className="peer w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-900 placeholder-transparent focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:text-white"
                    />
                    <label className="absolute left-4 -top-2 bg-white px-1 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-indigo-500 dark:bg-gray-900">
                      Your Email
                    </label>
                  </motion.div>
                </div>

                {/* Message */}
                <motion.div
                  variants={fadeUp}
                  custom={0.5}
                  className="relative"
                >
                  <textarea
                    rows={5}
                    required
                    placeholder="Your Message"
                    className="peer w-full resize-none rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-gray-900 placeholder-transparent focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:text-white"
                  />
                  <label className="absolute left-4 -top-2 bg-white px-1 text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-indigo-500 dark:bg-gray-900">
                    Your Message
                  </label>
                </motion.div>

                {/* Button */}
                <motion.div variants={fadeUp} custom={0.6}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300"
                  >
                    Send Message →
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>

          {/* Newsletter Box */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-900">
              <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
                Subscribe to Our Newsletter
              </h3>
              <p className="mb-6 text-gray-600 dark:text-gray-400">
                Get the latest updates, news, and special offers directly in
                your inbox.
              </p>

              <NewsLatterBox />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
