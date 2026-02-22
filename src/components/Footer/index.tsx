"use client";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <footer className="dark:bg-gray-dark relative z-10 bg-white pt-16 md:pt-20 lg:pt-24">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            {/* Company Info */}
            <div className="w-full px-4 md:w-1/2 lg:w-4/12 xl:w-5/12">
              <div className="mb-12 max-w-[360px] lg:mb-16">
                <Link href="/" className="mb-8 inline-block">
                   <Image
                    src="/images/logo/codeorbite11.png"
                    alt="Web21AppSolutions Logo"
                    className="w-full dark:hidden"
                    width={160}
                    height={40}
                  />
                  <Image
                     src="/images/logo/codeorbite11.png"
                    alt="Web21AppSolutions Logo"
                    className="hidden w-full dark:block"
                    width={160}
                    height={40}
                  /> 
            
                </Link>
                <p className="text-body-color dark:text-body-color-dark mb-9 text-base leading-relaxed">
                  Web21AppSolutions delivers cutting-edge IT services, software
                  development, and digital transformation solutions to help
                  businesses thrive in the modern world.
                </p>
                <div className="flex items-center">
                  {/* LinkedIn */}
                  <a
                    href="https://linkedin.com/company/Web21AppSolutions"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary mr-6 duration-300"
                  >
                    <svg
                      width="17"
                      height="16"
                      viewBox="0 0 17 16"
                      className="fill-current"
                    >
                      <path d="M15.2196 0H1.99991C1.37516 0 0.875366 0.497491 0.875366 1.11936V14.3029C0.875366 14.8999 1.37516 15.4222 1.99991 15.4222H15.1696C15.7943 15.4222 16.2941 14.9247 16.2941 14.3029V1.09448C16.3441 0.497491 15.8443 0 15.2196 0ZM5.44852 13.1089H3.17444V5.7709H5.44852V13.1089ZM4.29899 4.75104C3.54929 4.75104 2.97452 4.15405 2.97452 3.43269C2.97452 2.71133 3.57428 2.11434 4.29899 2.11434C5.02369 2.11434 5.62345 2.71133 5.62345 3.43269C5.62345 4.15405 5.07367 4.75104 4.29899 4.75104ZM14.07 13.1089H11.796V9.55183C11.796 8.7061 11.771 7.58674 10.5964 7.58674C9.39693 7.58674 9.222 8.53198 9.222 9.47721V13.1089H6.94792V5.7709H9.17202V6.79076H9.19701C9.52188 6.19377 10.2466 5.59678 11.3711 5.59678C13.6952 5.59678 14.12 7.08925 14.12 9.12897V13.1089H14.07Z" />
                    </svg>
                  </a>

                  {/* Twitter */}
                  <a
                    href="https://twitter.com/Web21AppSolutions"
                    aria-label="Twitter"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary mr-6 duration-300"
                  >
                    <svg
                      width="18"
                      height="14"
                      viewBox="0 0 18 14"
                      className="fill-current"
                    >
                      <path d="M17.5058 2.07119C17.3068 1.2488 16.7099 0.609173 15.9423 0.395963C14.5778 7.26191e-08 9.0627 0 9.0627 0C9.0627 0 3.54766 7.26191e-08 2.18311 0.395963C1.41555 0.609173 0.818561 1.2488 0.619565 2.07119C0.25 3.56366 0.25 6.60953 0.25 6.60953C0.25 6.60953 0.25 9.68585 0.619565 11.1479C0.818561 11.9703 1.41555 12.6099 2.18311 12.8231C3.54766 13.2191 9.0627 13.2191 9.0627 13.2191C9.0627 13.2191 14.5778 13.2191 15.9423 12.8231C16.7099 12.6099 17.3068 11.9703 17.5058 11.1479C17.8754 9.68585 17.8754 6.60953 17.8754 6.60953C17.8754 6.60953 17.8754 3.56366 17.5058 2.07119ZM7.30016 9.44218V3.77687L11.8771 6.60953L7.30016 9.44218Z" />
                    </svg>
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/Web21AppSolutions"
                    aria-label="GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary duration-300"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 22 22"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.1 10.4939V7.42705C12.1 6.23984 13.085 5.27741 14.3 5.27741H16.5V2.05296L13.5135 1.84452C10.9664 1.66676 8.8 3.63781 8.8 6.13287V10.4939H5.5V13.7183H8.8V20.1667H12.1V13.7183H15.4L16.5 10.4939H12.1Z"
                        fill="currentColor"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12 xl:w-2/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-10 text-xl font-bold text-black dark:text-white">
                  Sevices
                </h2>
                <ul>
                  <li>
                    <Link
                      href="/ai-ml-software-development"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      AL $ ML
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/web-development-company-india"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Web Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/ui-ux-design-company-india"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      UI/UX Design
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cloud-services"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Cloud Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/mobile-app-development-india"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Mobile App Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/software-testing-services"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Software Testing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/custom-api-development"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Web Api
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/database-management-services"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      DataBase
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Resources */}
            <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12 xl:w-2/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-10 text-xl font-bold text-black dark:text-white">
                  Technologies
                </h2>
                <ul>
                  <li>
                    <Link
                      href="/angular-development-company-india"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Angular
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/reactjs-development-company"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      React.js
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/javascript-development-company"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Javascript
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/typescript-development-company"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      TypeScript
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/vue-js-development-company"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Vue.js
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/nodejs-development-company-india"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Node.js
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/javascript-development-company"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Next.js
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/react-native-development-company"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      React native
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="w-full px-4 md:w-1/2 lg:w-4/12 xl:w-3/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-10 text-xl font-bold text-black dark:text-white">
                  Quick Links
                </h2>
                <ul>
                  <li>
                    <Link
                      href="/about"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/portfolio"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/careers"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Career
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Contact
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/blog"
                      className="hover:text-primary mb-4 inline-block"
                    >
                      Blog
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="h-px w-full bg-linear-to-r from-transparent via-[#D2D8E183] to-transparent dark:via-[#959CB183]"></div>
          <div className="py-8">
            <p className="text-body-color text-center text-base dark:text-white">
              © {new Date().getFullYear()} Web21AppSolutions. All rights
              reserved. Built with ❤️ for innovative businesses.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
