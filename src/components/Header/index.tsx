"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, Phone, Mail } from "lucide-react";
import menuData from "./menuData";

const Header = () => {
  const pathname = usePathname();

  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          sticky
            ? "backdrop-blur-xl bg-white/10 dark:bg-black/30 shadow-lg border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-[80px]">

            {/* LOGO */}
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo/codeorbite11.png"
                alt="CodeOrbite"
                width={140}
                height={40}
              />
            </Link>

            {/* DESKTOP MENU */}
            <nav className="hidden lg:flex items-center gap-10">
              {menuData.map((item, index) => (
                <div key={index} className="relative group">
                  {item.path ? (
                    <Link
                      href={item.path}
                      className={`text-sm font-medium transition ${
                        pathname === item.path
                          ? "text-yellow"
                          : "text-white/80 hover:text-yellow"
                      }`}
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <>
                      <button className="flex items-center gap-1 text-white/80 hover:text-yellow">
                        {item.title}
                        <ChevronDown size={16} />
                      </button>

                      {/* ===== MEGA DROPDOWN ===== */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-6 w-[80vw] max-w-5xl bg-white/10 dark:bg-black/40 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500">

                        <div className="grid grid-cols-3 gap-6 p-8">

                          {/* MENU LINKS */}
                          <div className="col-span-2 space-y-3">
                            <h3 className="text-white font-semibold text-lg mb-2">
                              Explore
                            </h3>

                            {item.submenu.map((sub, i) => (
                              <Link
                                key={i}
                                href={sub.path}
                                className="block px-4 py-2 rounded-xl text-sm text-white/80 hover:bg-white/10 hover:text-yellow transition"
                              >
                                {sub.title}
                              </Link>
                            ))}
                          </div>

                          {/* CONTACT BOX */}
                          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                            <h3 className="text-white font-semibold mb-4">
                              Contact Us
                            </h3>

                            <div className="space-y-3 text-sm text-white/80">

                              <div className="flex items-center gap-2">
                                <Phone size={16} />
                                <span>7505786956</span>
                              </div>

                              <div className="flex items-center gap-2">
                                <Phone size={16} />
                                <span>9907012417</span>
                              </div>

                              <div className="flex items-center gap-2">
                                <Mail size={16} />
                                <span>codeorbite@gmail.com</span>
                              </div>

                            </div>

                            <Link
                              href="/contact"
                              className="inline-block mt-5 px-4 py-2 rounded-full bg-yellow text-black text-sm font-medium hover:scale-105 transition"
                            >
                              Contact Now
                            </Link>
                          </div>

                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </nav>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4">

              <Link
                href="/contact"
                className="hidden lg:inline-block px-5 py-2 rounded-full bg-gradient-to-r from-yellow to-orange-500 text-black text-sm font-semibold hover:scale-105 transition"
              >
                Get In Touch
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-white"
              >
                {mobileOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================= MOBILE DRAWER ================= */}
      <div
        className={`fixed top-0 right-0 h-full w-[300px] bg-black/90 backdrop-blur-xl z-50 transform transition-transform duration-500 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-5 border-b border-white/10">
          <span className="text-white font-semibold text-lg">Menu</span>
          <button onClick={() => setMobileOpen(false)}>
            <X size={24} className="text-white" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {menuData.map((item, index) => (
            <div key={index}>
              {item.path ? (
                <Link
                  href={item.path}
                  className={`block py-2 ${
                    pathname === item.path
                      ? "text-yellow font-semibold"
                      : "text-white/80"
                  }`}
                >
                  {item.title}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === index ? null : index
                      )
                    }
                    className="flex justify-between w-full text-white/80 py-2"
                  >
                    {item.title}
                    <ChevronDown
                      size={18}
                      className={`transition ${
                        openDropdown === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openDropdown === index && (
                    <div className="pl-4 mt-2 space-y-2">
                      {item.submenu.map((sub, i) => (
                        <Link
                          key={i}
                          href={sub.path}
                          className="block text-sm text-white/60 hover:text-yellow"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}

          {/* CONTACT INFO */}
          <div className="mt-8 border-t border-white/10 pt-5 text-white/70 text-sm space-y-2">
            <div>📞 7505786956</div>
            <div>📞 9907012417</div>
            <div>✉️ codeorbite@gmail.com</div>
          </div>
        </div>
      </div>

      {/* OVERLAY */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        />
      )}
    </>
  );
};

export default Header;