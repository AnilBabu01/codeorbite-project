"use client";

import { FaWhatsapp, FaPhoneAlt, FaLinkedinIn } from "react-icons/fa";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      
      {/* WhatsApp */}
      <a
        href="https://wa.me/917505786956"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition duration-300"
      >
        <FaWhatsapp size={20} />
      </a>

      {/* Call */}
      <a
        href="tel:+917505786956"
        className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition duration-300"
      >
        <FaPhoneAlt size={20} />
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/company/codeorbite0/posts/?feedView=all"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-700 hover:bg-blue-800 text-white p-4 rounded-full shadow-lg transition duration-300"
      >
        <FaLinkedinIn size={20} />
      </a>
    </div>
  );
}
