import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface PhotoWithEffectsProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const PhotoWithEffects = ({ src, alt, width, height }: PhotoWithEffectsProps) => {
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
      style={{ padding: '30px' }} // Add padding to prevent glow from being clipped
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative">
        <motion.img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="rounded-lg block"
          whileHover={{ 
            scale: 1.05,
            filter: 'drop-shadow(0 0 20px rgba(0, 255, 255, 0.8)) drop-shadow(0 0 40px rgba(0, 255, 255, 0.5))'
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
          style={{
            filter: 'drop-shadow(0 0 0px rgba(0, 255, 255, 0))'
          }}
        />
      </div>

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
