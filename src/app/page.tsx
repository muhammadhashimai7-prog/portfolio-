"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaWhatsapp, FaFacebook } from "react-icons/fa";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen scroll-smooth">

      {/* Navbar */}
      <header className="fixed w-full backdrop-blur-md bg-black/40 border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Hashim Developer
          </h1>

          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>

            {/* Social Icons */}
            <a href="https://github.com/YOURUSERNAME" target="_blank">
              <FaGithub className="hover:text-purple-400 transition text-xl" />
            </a>
            <a href="https://wa.me/923000000000" target="_blank">
              <FaWhatsapp className="hover:text-green-400 transition text-xl" />
            </a>
            <a href="https://facebook.com/YOURPROFILE" target="_blank">
              <FaFacebook className="hover:text-blue-400 transition text-xl" />
            </a>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="w-40 h-40 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 p-1 mx-auto mb-8">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-4xl font-bold">
              H
            </div>
          </div>

          <h2 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Hi, I'm Hashim
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Professional Next.js & Frontend Developer creating premium,
            high-performance web applications.
          </p>

          <div className="mt-8 flex gap-6 justify-center flex-wrap">
            <a
              href="#projects"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full hover:scale-110 transition"
            >
              View Work
            </a>

            <a
              href="/cv.pdf"
              download
              className="px-8 py-3 border border-purple-500 rounded-full hover:bg-purple-600 transition"
            >
              Download CV
            </a>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 max-w-6xl mx-auto text-center">
        <h3 className="text-4xl font-bold mb-8">About Me</h3>
        <p className="text-gray-400 max-w-3xl mx-auto">
          I'm Hashim, a passionate web developer specialized in Next.js,
          TypeScript & Tailwind CSS. I create branded, animated and
          production-ready web apps.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 bg-black/40 px-6">
        <h3 className="text-4xl font-bold text-center mb-16">Projects</h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {["Ecommerce Website", "Airport Booking", "WorldCup 2026"].map(
            (project, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-2xl backdrop-blur-md bg-white/5 border border-gray-800 hover:border-purple-500 transition"
              >
                <h4 className="text-xl font-semibold mb-4">{project}</h4>
                <p className="text-gray-400 text-sm">
                  Modern and responsive project built with latest technologies.
                </p>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 text-center px-6">
        <h3 className="text-4xl font-bold mb-8">Contact Me</h3>
        <p className="text-gray-400 mb-6">
          Let’s work together and build something amazing 🚀
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href="https://github.com/YOURUSERNAME"
            target="_blank"
            className="px-6 py-3 bg-gray-800 rounded-lg hover:bg-purple-600 transition flex items-center gap-2"
          >
            <FaGithub /> GitHub
          </a>

          <a
            href="https://wa.me/923000000000"
            target="_blank"
            className="px-6 py-3 bg-green-600 rounded-lg hover:scale-110 transition flex items-center gap-2"
          >
            <FaWhatsapp /> WhatsApp
          </a>

          <a
            href="https://facebook.com/YOURPROFILE"
            target="_blank"
            className="px-6 py-3 bg-blue-600 rounded-lg hover:scale-110 transition flex items-center gap-2"
          >
            <FaFacebook /> Facebook
          </a>
        </div>
      </section>

      <footer className="text-center py-8 border-t border-gray-800 text-gray-500">
        © {new Date().getFullYear()} Hashim Developer | Built with Next.js
      </footer>
    </main>
  );
}