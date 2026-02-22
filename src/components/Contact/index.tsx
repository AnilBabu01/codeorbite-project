"use client";

import { motion, Variants } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import NewsLatterBox from "./NewsLatterBox";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Contact = () => {
  return (
    <section className="relative overflow-hidden py-24 bg-black text-white">
      
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-[500px] h-[500px] bg-purple-600 opacity-30 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-indigo-600 opacity-30 blur-[120px] rounded-full" />
      </div>

      <div className="container">
        
        {/* Heading */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          custom={0}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Let’s Build Something Amazing 🚀
          </h2>
          <p className="text-gray-400">
            Have an idea? Let’s turn it into reality. Reach out and we’ll get
            back to you fast.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          
          {/* LEFT INFO PANEL */}
          <motion.div
            variants={fadeIn}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                icon: Mail,
                title: "Email Us",
                value: "support@codeorbite.com",
              },
              {
                icon: Phone,
                title: "Call Us",
                value: "+91 9876543210",
              },
              {
                icon: MapPin,
                title: "Location",
                value: "India",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                custom={i}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-indigo-500 transition"
              >
                <item.icon className="w-6 h-6 text-indigo-400" />
                <div>
                  <p className="text-sm text-gray-400">{item.title}</p>
                  <p className="font-medium">{item.value}</p>
                </div>
              </motion.div>
            ))}

            {/* Newsletter */}
            <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/10">
              <h3 className="text-lg font-semibold mb-2">
                Stay Updated ✨
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                Subscribe to get latest updates.
              </p>
              <NewsLatterBox />
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            className="lg:col-span-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeIn}
              custom={1}
              className="relative p-[1px] rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
            >
              <div className="rounded-2xl bg-black/80 backdrop-blur-xl p-8">
                
                <form className="space-y-6">
                  
                  {/* Name + Email */}
                  <div className="grid md:grid-cols-2 gap-6">
                    
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder=" "
                        className="peer w-full px-4 py-3 bg-transparent border border-gray-700 rounded-lg focus:border-indigo-500 outline-none"
                      />
                      <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-indigo-400 bg-black px-1">
                        Your Name
                      </label>
                    </div>

                    <div className="relative">
                      <input
                        type="email"
                        required
                        placeholder=" "
                        className="peer w-full px-4 py-3 bg-transparent border border-gray-700 rounded-lg focus:border-indigo-500 outline-none"
                      />
                      <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-indigo-400 bg-black px-1">
                        Your Email
                      </label>
                    </div>

                  </div>

                  {/* Message */}
                  <div className="relative">
                    <textarea
                      rows={5}
                      required
                      placeholder=" "
                      className="peer w-full px-4 py-3 bg-transparent border border-gray-700 rounded-lg focus:border-indigo-500 outline-none resize-none"
                    />
                    <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-indigo-400 bg-black px-1">
                      Your Message
                    </label>
                  </div>

                  {/* Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 font-semibold shadow-lg hover:shadow-indigo-500/30 transition"
                  >
                    Send Message 🚀
                  </motion.button>

                </form>

              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;