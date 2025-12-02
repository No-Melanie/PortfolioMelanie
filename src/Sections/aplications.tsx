import React from 'react';
import { motion } from 'framer-motion';
import {
  SiAdobephotoshop,
  SiCoreldraw,
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiCss3,
  SiHtml5,
  SiJavascript,
  SiFigma,
  SiPenpot,
  SiTailwindcss,
} from 'react-icons/si';

const cardData = [
  { label: 'Photoshop', icon: SiAdobephotoshop, color: '#31A8FF' },
  { label: 'CorelDraw', icon: SiCoreldraw, color: '#00903A' },
  { label: 'Figma', icon: SiFigma, color: '#e0e6ed' },
  { label: 'Next.js', icon: SiNextdotjs, color: '#000000' },
  { label: 'React', icon: SiReact, color: '#61DAFB' },
  { label: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { label: 'CSS3', icon: SiCss3, color: '#1572B6' },
  { label: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { label: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { label: 'Penpot', icon: SiPenpot, color: '#e0e6ed' },
  { label: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
];

const Card = ({ item }: { item: typeof cardData[0] }) => (
  <motion.div
    className="card relative flex items-center justify-center overflow-hidden rounded-xl p-6 shadow-2xl shadow-black/50"
    style={{ backgroundColor: 'var(--card-bg)', width: '120px', height: '120px' }}
    whileHover="hover"
    initial="initial"
  >
    <motion.div
      variants={{
        initial: { filter: 'blur(0px)', opacity: 1 },
        hover: { filter: 'blur(4px)', opacity: 0.6 },
      }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-center text-6xl text-white"
    >
      <item.icon style={{ color: item.color }} />
    </motion.div>
    <motion.div
      variants={{
        initial: { opacity: 0, scale: 0.8 },
        hover: { opacity: 1, scale: 1 },
      }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <span className="font-bold text-white text-lg drop-shadow-md">{item.label}</span>
    </motion.div>
  </motion.div>
);

export default function AplicationsSection() {
  return (
    <div className="aplications mt-20 mx-10 overflow-hidden">
      <div className="section-title fade-in mb-10 text-center">
        <h2 className="text-3xl  text-white">I can work with:</h2>
      </div>

      <div className="carousel flex w-full overflow-hidden gap-6">
        <div className="group flex gap-6 animate-loop-scroll">
          {cardData.map((item, index) => (
            <Card item={item} key={`a-${index}`} />
          ))}
        </div>

        <div aria-hidden="true" className="group flex gap-6 animate-loop-scroll">
          {cardData.map((item, index) => (
            <Card item={item} key={`b-${index}`} />
          ))}
        </div>
      </div>
    </div>
  );
}