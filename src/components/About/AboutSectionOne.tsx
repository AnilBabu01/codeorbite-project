"use client";

import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";

const checkIcon = (
  <svg width="16" height="13" viewBox="0 0 16 13" className="fill-current">
    <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
  </svg>
);

const AboutSectionOne = () => {
  const List = ({ text }: { text: string }) => (
    <div className="flex items-start gap-4 mb-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg">
        {checkIcon}
      </span>
      <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">{text}</p>
    </div>
  );

  return (
    <section id="about" className="relative bg-gradient-to-b from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-black py-20 lg:py-28 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">
          {/* Left Content */}
          <div className="lg:w-1/2">
            <SectionTitle
              title="Innovative IT Solutions for Your Business Growth"
              paragraph="We specialize in delivering cutting-edge IT services, from software development and cloud solutions to AI integration, helping businesses streamline operations, boost productivity, and stay ahead in the digital era."
              mb="32px"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <List text="Custom Software Development" />
              <List text="Web & Mobile App Solutions" />
              <List text="Cloud & DevOps Services" />
              <List text="Comprehensive IT Consulting" />
              <List text="Long-term Support & Maintenance" />
              <List text="Secure & Scalable Architecture" />
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:w-1/2 relative flex justify-center items-center">
            <div className="relative w-full max-w-md lg:max-w-lg aspect-square rounded-xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-500">
              <Image
                src="/images/about/about-image.svg"
                alt="about-image"
                fill
                className="object-cover rounded-xl dark:hidden"
              />
              <Image
                src="/images/about/about-image-dark.svg"
                alt="about-image-dark"
                fill
                className="object-cover rounded-xl hidden dark:block"
              />
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-10 -left-10 h-24 w-24 rounded-full bg-indigo-200 opacity-50 blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-pink-200 opacity-40 blur-3xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionOne;
