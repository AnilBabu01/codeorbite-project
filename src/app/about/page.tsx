import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us | Codeorbite",
  description: "Learn more about our journey, mission, and team.",
};

const stats = [
  { label: "Projects Completed", value: "120+" },
  { label: "Happy Clients", value: "80+" },
  { label: "Years Experience", value: "5+" },
  { label: "Team Members", value: "25+" },
];

const timeline = [
  {
    year: "2020",
    title: "Started Journey",
    desc: "We began as a small startup with big dreams.",
  },
  {
    year: "2021",
    title: "First 50 Clients",
    desc: "Achieved our first milestone with global clients.",
  },
  {
    year: "2023",
    title: "Scaling Up",
    desc: "Expanded team and services worldwide.",
  },
  {
    year: "2025",
    title: "Future Vision",
    desc: "Building next-gen digital products.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-black text-white pt-20">

      {/* HERO */}
      <section className="py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About <span className="text-purple-400">Codeorbite</span>
        </h1>
        <p className="text-gray-300 max-w-xl mx-auto">
          We create modern, scalable, high-performance digital products.
        </p>
      </section>

      {/* STATS */}
      <section className="py-10 px-6 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg border border-white/10 p-5 rounded-xl text-center hover:scale-105 transition"
          >
            <h2 className="text-2xl font-bold text-purple-400">
              {item.value}
            </h2>
            <p className="text-gray-300 text-sm">{item.label}</p>
          </div>
        ))}
      </section>

      {/* ABOUT */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div className="relative w-full h-[350px]">
          <Image
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="about"
            fill
            priority
            className="rounded-2xl object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-gray-300 mb-3">
            Codeorbite is a tech company focused on building modern web and mobile applications.
          </p>
          <p className="text-gray-400">
            Our mission is to deliver scalable, high-performance, and user-friendly digital products.
          </p>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Journey
        </h2>

        <div className="max-w-3xl mx-auto space-y-6">
          {timeline.map((item, index) => (
            <div key={index} className="flex gap-4 items-start">
              
              <div className="text-purple-400 font-bold text-lg">
                {item.year}
              </div>

              <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-4 rounded-xl w-full">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Let’s Build Something Amazing 🚀
        </h2>
        <p className="text-gray-400 mb-6">
          Ready to start your project?
        </p>
        <button className="px-8 py-3 bg-purple-600 rounded-full hover:bg-purple-700 transition shadow-lg">
          Get Started
        </button>
      </section>

    </div>
  );
}