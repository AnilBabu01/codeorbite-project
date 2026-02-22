"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-[#0f172a] via-[#020617] to-black text-white pt-20 pb-10 overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_top_left,_#3b82f6,_transparent_40%)]"></div>

      <div className="container relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo/codeorbite11.png"
                alt="Logo"
                width={150}
                height={40}
              />
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              We build modern digital solutions including web apps, mobile apps,
              and scalable cloud systems to help your business grow faster.
            </p>

            {/* Social */}
            <div className="flex gap-4">
              {["linkedin", "twitter", "github"].map((item, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-blue-500 transition duration-300 hover:scale-110"
                >
                  <span className="text-sm capitalize">{item[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              {[
                "AI & ML",
                "Web Development",
                "Mobile Apps",
                "UI/UX Design",
                "Cloud Services",
                "API Development",
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Technologies</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              {[
                "React.js",
                "Next.js",
                "Node.js",
                "Laravel",
                "React Native",
                "TypeScript",
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    href="#"
                    className="hover:text-blue-400 transition"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get latest updates and news.
            </p>

            <div className="flex items-center bg-white/10 rounded-lg overflow-hidden">
              <div className="px-3 text-gray-400">
                <Mail size={18} />
              </div>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full bg-transparent outline-none text-sm px-2 py-3"
              />
              <button className="bg-blue-500 hover:bg-blue-600 px-4 py-3 transition">
                <Send size={16} />
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-3">
              No spam. Only useful content.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-10"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-gray-400 text-sm gap-4">
          <p>
            © {new Date().getFullYear()} Codeorbite. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link href="#" className="hover:text-blue-400">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-blue-400">
              Terms
            </Link>
            <Link href="#" className="hover:text-blue-400">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;