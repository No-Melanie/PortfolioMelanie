import React from 'react';
import { motion } from 'framer-motion';
import HeroBackground from '../app/Components/HeroBackground';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="hero relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--darker-bg)] to-[var(--dark-bg)]"
    >
      <HeroBackground />

      <div className="hero-content relative z-10 text-center px-6 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold mb-4 text-[var(--light-text)] drop-shadow-[0_0_30px_rgba(0,229,255,0.3)]"
        >
          Crafting Digital Experiences
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="subtitle text-xl md:text-2xl text-[var(--primary-cyan)] mb-8 font-light"
        >
          Frontend Developer & UI/UX Designer
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg text-[var(--medium-text)] mb-10 max-w-2xl mx-auto"
        >
          Transforming ideas into elegant, user-centered digital solutions with a passion for clean code and intuitive design.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="btn-group flex gap-4 justify-center flex-wrap"
        >
          <a href="#portfolio" className="btn btn-primary">
            <i className="fas fa-briefcase mr-2"></i>
            View My Work
          </a>
          <a href="#contact" className="btn btn-outline">
            <i className="fas fa-envelope mr-2"></i>
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;