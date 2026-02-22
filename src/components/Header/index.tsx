"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";

const Header = () => {
  const pathname = usePathname();

  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  // Sticky Effect
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          sticky
            ? "bg-primary dark:bg-black/70 backdrop-blur-xl shadow-md"
            : " bg-primary"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-[85px]">

            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo/codeorbite11.png"
                alt="CodeOrbite"
                width={150}
                height={40}
                priority
                className="object-contain"
              />
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-8">
              {menuData.map((item, index) => (
                <div key={index} className="relative group">
                  {item.path ? (
                    <Link
                      href={item.path}
                      className={`relative text-[15px] font-medium transition duration-300 ${
                        pathname === item.path
                          ? "text-white"
                          : "text-white dark:text-gray-300 hover:text-yellow"
                      }`}
                    >
                      {item.title}
                      <span
                        className={`absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300 ${
                          pathname === item.path
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  ) : (
                    <>
                      <button className="flex items-center gap-1 text-white dark:text-gray-300 hover:text-yellow transition">
                        {item.title}
                        <ChevronDown size={16} />
                      </button>

                      {/* Dropdown */}
                      <div className="absolute left-0 top-full mt-6 w-60 bg-primary dark:bg-gray-900 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        <div className="p-5 space-y-3">
                          {item.submenu.map((sub, i) => (
                            <Link
                              key={i}
                              href={sub.path}
                              className="block px-3 py-2 rounded-lg text-sm text-white dark:text-gray-300 hover:bg-primary/10 hover:text-yellow transition"
                            >
                              {sub.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-4">

              {/* CTA Button */}
              <Link
                href="/contact"
                className="hidden lg:inline-block px-5 py-2 rounded-full bg-yellow text-white text-sm font-medium hover:scale-105 transition"
              >
                Get Started
              </Link>

              {/* <ThemeToggler /> */}

           
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-white dark:text-white"
              >
                {mobileOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================= MOBILE DRAWER ================= */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white dark:bg-black shadow-2xl z-50 transform transition-transform duration-500 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b dark:border-gray-800">
          <span className="font-semibold text-lg">Menu</span>
          <button onClick={() => setMobileOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {menuData.map((item, index) => (
            <div key={index}>
              {item.path ? (
                <Link
                  href={item.path}
                  className={`block py-2 text-base ${
                    pathname === item.path
                      ? "text-primary font-semibold"
                      : "text-gray-700 dark:text-gray-300"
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
                    className="flex justify-between items-center w-full py-2 text-gray-700 dark:text-gray-300"
                  >
                    {item.title}
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${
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
                          className="block py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-primary"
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

          <Link
            href="/contact"
            className="block mt-6 text-center px-4 py-2 rounded-full bg-primary text-white font-medium"
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* Overlay */}
      {/* {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
        />
      )} */}
    </>
  );
};

export default Header;
