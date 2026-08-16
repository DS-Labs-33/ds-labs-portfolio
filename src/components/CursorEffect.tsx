"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CODING_ELEMENTS = [
  "< />", "{ }", "( )", "[ ]", "=>", "===", "&&", "||", "++", "--",
  "const", "let", "function", "return", "if", "else", "import", "export"
];

interface Particle {
  id: number;
  x: number;
  y: number;
  text: string;
  rotation: number;
  targetRotation: number;
}

export function CursorEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const lastPos = useRef({ x: 0, y: 0 });
  const idCounter = useRef(0);

  useEffect(() => {
    // Only run on non-touch devices to avoid weird behavior on mobile
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      const distance = Math.hypot(
        clientX - lastPos.current.x,
        clientY - lastPos.current.y
      );

      // Spawn a new element every 80 pixels of movement
      if (distance > 80) {
        lastPos.current = { x: clientX, y: clientY };
        const baseRotation = Math.random() * 60 - 30; // Random rotation between -30 and 30 deg
        
        const newParticle: Particle = {
          id: idCounter.current++,
          x: clientX,
          y: clientY,
          text: CODING_ELEMENTS[Math.floor(Math.random() * CODING_ELEMENTS.length)],
          rotation: baseRotation,
          targetRotation: baseRotation + (Math.random() * 40 - 20),
        };

        setParticles((prev) => [...prev, newParticle]);

        // Remove the particle after animation completes
        setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
        }, 1500);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ 
              opacity: 0.8, 
              scale: 0.5, 
              x: particle.x, 
              y: particle.y, 
              rotate: particle.rotation 
            }}
            animate={{ 
              opacity: 0, 
              scale: 1.5, 
              y: particle.y - 120, // Float upwards
              rotate: particle.targetRotation // Precomputed rotation
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute text-sm font-mono font-bold text-[var(--accent)]"
            style={{ 
              left: 0, 
              top: 0, 
              textShadow: "2px 2px 0px var(--border)",
              WebkitTextStroke: "1px var(--border)"
            }}
          >
            {particle.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
