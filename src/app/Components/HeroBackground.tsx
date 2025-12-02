import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

const Wave = ({
  color,
  opacity,
  yOffset,
  duration,
  delay,
  reverse = false,
}: {
  color: string;
  opacity: number;
  yOffset: number;
  duration: number;
  delay: number;
  reverse?: boolean;
}) => {
  return (
    <motion.div
      className="absolute bottom-0 left-0 w-[200%] h-full pointer-events-none"
      style={{
        y: yOffset,
        opacity: opacity,
        x: 0,
      }}
      animate={{
        x: reverse ? ['0%', '-50%'] : ['-50%', '0%'],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: 'linear',
        delay: delay,
      }}
    >
      <svg
        viewBox="0 0 1440 320"
        className="w-full h-full block"
        preserveAspectRatio="none"
      >
        <path
          fill={color}
          d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>
    </motion.div>
  );
};

const Bubble = ({ delay, duration, left, size }: { delay: number; duration: number; left: number; size: number }) => {
    return (
        <motion.div
            className="absolute rounded-full backdrop-blur-sm"
            style={{
                backgroundColor: "var(--ocean-blue)", 
                left: `${left}%`,
                width: size,
                height: size,
                bottom: -size,
            }}
            animate={{
                y: [0, -1000], // Move up significantly
                opacity: [0, 0.3, 0], // Fade in and out
                x: [0, Math.random() * 50 - 25, 0] // Slight horizontal wobble
            }}
            transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "linear",
            }}
        />
    );
};

const HeroBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const { scrollY } = useScroll();
  const [bubbles, setBubbles] = useState<{id: number, left: number, size: number, duration: number, delay: number}[]>([]);

  useEffect(() => {
      // Generate random bubbles
      const newBubbles = Array.from({ length: 80 }).map((_, i) => ({
          id: i,
          left: Math.random() * 100,
          size: Math.random() * 20 + 5, // 5px to 20px
          duration: Math.random() * 15 + 10, // 10s to 25s
          delay: Math.random() * 20,
      }));
      setBubbles(newBubbles);

      // Mouse move handler
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const width = window.innerWidth;
        const height = window.innerHeight;
        mouseX.set(clientX / width);
        mouseY.set(clientY / height);
      };
      
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const springConfig = { damping: 15, stiffness: 150 };
  const wave1Y = useSpring(useTransform(mouseY, [0, 1], [20, -20]), springConfig);
  const wave2Y = useSpring(useTransform(mouseY, [0, 1], [30, -30]), springConfig);
  const wave3Y = useSpring(useTransform(mouseY, [0, 1], [40, -40]), springConfig);

  // Scroll animations
  const waveScrollY = useTransform(scrollY, [0, 300], [0, -100]);
  const waveOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const waveScaleY = useTransform(scrollY, [0, 300], [1, 1.5]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <motion.div 
        className="w-full h-full relative"
        style={{ y: waveScrollY, opacity: waveOpacity, scaleY: waveScaleY, transformOrigin: 'bottom' }}
      >
        {/* Bubbles */}
        {bubbles.map(bubble => (
            <Bubble key={bubble.id} {...bubble} />
        ))}

        {/* Animated Waves */}
        <motion.div style={{ y: wave1Y }} className="absolute bottom-0 left-0 w-full h-64">
           <Wave color="var(--primary-cyan)" opacity={0.3} yOffset={0} duration={20} delay={0} />
        </motion.div>
        <motion.div style={{ y: wave2Y }} className="absolute bottom-[-20px] left-0 w-full h-64">
           <Wave color="var(--primary-cyan)" opacity={0.4} yOffset={10} duration={15} delay={-5} reverse />
        </motion.div>
        <motion.div style={{ y: wave3Y }} className="absolute bottom-[-40px] left-0 w-full h-64">
           <Wave color="var(--primary-cyan)" opacity={0.5} yOffset={20} duration={10} delay={-2} />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroBackground;
