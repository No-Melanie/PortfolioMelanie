import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface PhotoWithEffectsProps {
  src: string;
  alt: string;
}

const PhotoWithEffects = ({ src, alt }: PhotoWithEffectsProps) => {
  const [isHovered, setIsHovered] = useState(false);


  const bubbles = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    left: Math.random() * 80 + 10, 
    size: Math.random() * 15 + 8, 
    delay: Math.random() * 0.5,
    duration: Math.random() * 2 + 4, 
  }));

  return (
      <motion.div
      className="relative inline-block"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        className="relative overflow-hidden rounded-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="rounded-lg block"
        />
      </motion.div>

        {/* Bubbles that appear on hover */}
        {isHovered && bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              backgroundColor: "var(--primary-cyan)",
              left: `${bubble.left}%`,
              width: bubble.size,
              height: bubble.size,
              bottom: 0,
              opacity: 0.4,
            }}
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: -600,
              opacity: [0, 0.6, 0],
              x: [0, Math.random() * 30 - 15, 0]
            }}
            transition={{
              duration: bubble.duration,
              delay: bubble.delay,
              ease: "easeOut",
            }}
          />
        ))}
    </motion.div>
  );
};

export default PhotoWithEffects;
