"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const router = useRouter();
  const handleRedirect = () => router.push("/application-portal");

  const programsData = [
    { img: "/images/prog-arts.jpeg", title: "Primary Education", desc: "Foundational learning for young minds." },
    { img: "/images/secondary.jpg", title: "Secondary Education", desc: "Comprehensive curriculum for growing students." },
    { img: "/images/higher.jpg", title: "Higher Education", desc: "Advanced courses to prepare for higher studies." },
  ];

  const aboutData = [
    {
      img: "/images/mission.jpg",
      title: "Our Mission",
      desc: "To provide quality education and foster holistic development for every student.",
    },
    {
      img: "/images/vision.jpg",
      title: "Our Vision",
      desc: "To nurture future leaders who are compassionate, innovative, and globally aware.",
    },
    {
      img: "/images/strategy.webp",
      title: "Our Values",
      desc: "Integrity, creativity, collaboration, and excellence guide everything we do.",
    },
  ];

  const whyData = [
    { img: "/images/eduaction.jpg", title: "Quality Education" },
    { img: "/images/faculty.jpg", title: "Experienced Faculty" },
    { img: "/images/facilty.jpg", title: "Modern Facilities" },
    { img: "/images/values.jpg", title: "Strong Values" },
  ];

  const activitiesData = [
    { img: "/images/Sports1.webp", title: "Sports Events" },
    { img: "/images/cultural.jpg", title: "Cultural Programs" },
    { img: "/images/science.jpg", title: "Science Exhibitions" },
  ];

  const [currentAbout, setCurrentAbout] = useState(0);

  // Auto-scroll About Us slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAbout((prev) => (prev + 1) % aboutData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full font-sans overflow-x-hidden">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md flex justify-between items-center px-4 md:px-8 py-3">
        <h1 className="text-lg md:text-2xl font-bold text-blue-600">Admission Portal</h1>
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          {["About", "Programs", "Admission", "Activities", "Contact"].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-blue-600 transition-colors">
              {link}
            </a>
          ))}
        </nav>
        <div className="flex gap-2 md:gap-3">
          <Button
            onClick={handleRedirect}
            className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-4 md:px-6 py-2 rounded-lg shadow hover:scale-105 transition-transform"
          >
            Apply Now
          </Button>
          <Button
            onClick={handleRedirect}
            className="bg-gradient-to-r from-cyan-400 to-blue-600 text-white px-4 md:px-6 py-2 rounded-lg shadow hover:scale-105 transition-transform"
          >
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <Image src="/images/hero.jpg" alt="Students" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="z-10 px-6 py-8 rounded-xl max-w-lg md:max-w-2xl bg-gradient-to-r from-blue-800/80 via-blue-600/70 to-cyan-500/70 shadow-lg text-white"
        >
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-2xl md:text-5xl font-bold mb-4"
          >
            Welcome to the Admission Portal
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-sm md:text-lg mb-6"
          >
            Apply easily and securely for the upcoming academic session.
          </motion.p>
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
          >
            <Button
              onClick={handleRedirect}
              className="bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition-transform text-sm md:text-base"
            >
              Start Application
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Principal's Message */}
      <section className="py-16 px-4 md:px-8 bg-gray-50 flex flex-col md:flex-row items-center gap-6 md:gap-12">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <Image
            src="/images/principal.jpg"
            alt="Principal"
            width={400}
            height={400}
            className="rounded-full shadow-2xl border-4 border-blue-500 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <h3 className="text-xl md:text-3xl font-bold mb-3">Message from the Principal</h3>
          <p className="text-gray-700 mb-3 text-sm md:text-base">
            Welcome! Our school provides quality education, nurtures creativity, and empowers students to achieve their full potential. Join us and build a bright future.
          </p>
          <p className="text-gray-700 italic font-medium text-sm md:text-base">— Principal</p>
        </motion.div>
      </section>

      {/* About Us Slider */}
      <section id="about" className="py-16 px-4 md:px-8 bg-white relative">
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-10">About Us</h3>
        <div className="max-w-md md:max-w-2xl mx-auto relative h-80 sm:h-96">
          {aboutData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: currentAbout === index ? 1 : 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <div className="bg-gradient-to-tr from-blue-100 to-cyan-100 p-4 md:p-6 rounded-2xl shadow-xl text-center h-full flex flex-col items-center justify-center">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={400}
                  height={250}
                  className="rounded-xl mb-2 sm:mb-4 object-cover w-full h-36 sm:h-56 md:h-64"
                />
                <h4 className="text-base md:text-lg font-bold mb-1">{item.title}</h4>
                <p className="text-gray-700 text-xs md:text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="py-16 px-4 md:px-8 bg-gray-50">
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-10">Our Programs</h3>
        <div className="flex flex-col gap-10">
          {programsData.map((program, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className={`flex flex-col md:flex-row items-center gap-4 md:gap-6 ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              <motion.div
                whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? -2 : 2 }}
                className="w-full md:w-1/2 bg-gradient-to-tr from-blue-100 to-cyan-100 p-3 rounded-2xl shadow-lg cursor-pointer overflow-hidden"
              >
                <Image src={program.img} alt={program.title} width={500} height={300} className="rounded-xl object-cover w-full h-44 sm:h-56 md:h-64" />
              </motion.div>
              <motion.div
                className="w-full md:w-1/2 text-center md:text-left"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h4 className="text-lg md:text-xl font-bold mb-1">{program.title}</h4>
                <p className="text-gray-700 text-xs md:text-base">{program.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why This School */}
      <section className="py-16 px-4 md:px-8 bg-white text-center">
        <h3 className="text-2xl md:text-3xl font-bold mb-10">Why This School?</h3>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {whyData.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.06, rotate: i % 2 === 0 ? 2 : -2 }}
              className="bg-gradient-to-tr from-cyan-100 to-blue-100 p-4 md:p-6 rounded-2xl shadow-lg cursor-pointer w-40 md:w-48 mx-auto mb-4"
            >
              <Image src={item.img} alt={item.title} width={250} height={180} className="rounded-lg mb-2 md:mb-4 w-full h-32 md:h-40 object-cover" />
              <h4 className="text-sm md:text-base font-bold">{item.title}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Activities */}
      <section id="activities" className="py-16 px-4 md:px-8 bg-gray-50">
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-10">Our Activities</h3>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {activitiesData.map((activity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? -2 : 2 }}
              className="relative bg-gradient-to-tr from-blue-100 to-cyan-100 p-3 md:p-5 rounded-2xl shadow-lg cursor-pointer overflow-hidden w-64 md:w-72 mb-4"
            >
              <Image src={activity.img} alt={activity.title} width={350} height={200} className="rounded-xl mb-2 md:mb-4 object-cover w-full h-40 md:h-48" />
              <h4 className="text-sm md:text-lg font-bold">{activity.title}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-4 md:px-8 bg-gray-50 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Contact Us</h3>
          <p className="text-gray-700 mb-1 text-sm md:text-base">Email: info@admissionportal.com</p>
          <p className="text-gray-700 text-sm md:text-base">Phone: +123 456 789</p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white py-6 text-center">
        <p className="text-sm md:text-base">© 2025 Admission Portal. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
