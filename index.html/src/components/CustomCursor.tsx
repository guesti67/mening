import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    // Disable custom cursor on touch devices or reduced motion
    if (typeof window === 'undefined' || prefersReduced) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      if (
        target?.tagName === 'BUTTON' ||
        target?.tagName === 'A' ||
        target?.tagName === 'INPUT' ||
        target?.closest('button') ||
        target?.closest('a') ||
        target?.getAttribute('role') === 'button' ||
        target?.classList.contains('cursor-pointer')
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseDown = () => setIsHovered(true);
    const onMouseUp = () => setIsHovered(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isVisible, prefersReduced]);

  if (prefersReduced || !isVisible) return null;

  return (
    <>
      {/* Outer Glow Halo */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full mix-blend-screen hidden md:block"
        animate={{
          x: position.x - (isPointer ? 24 : 16),
          y: position.y - (isPointer ? 24 : 16),
          width: isPointer ? 48 : 32,
          height: isPointer ? 48 : 32,
          backgroundColor: isPointer ? 'rgba(255, 122, 0, 0.15)' : 'rgba(255, 122, 0, 0.08)',
          borderColor: isPointer ? 'rgba(255, 122, 0, 0.5)' : 'rgba(255, 255, 255, 0.2)',
          scale: isHovered ? 0.8 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 450,
          damping: 28,
          mass: 0.2,
        }}
        style={{
          borderWidth: 1,
          borderStyle: 'solid',
        }}
      />

      {/* Center Core Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 w-2 h-2 rounded-full bg-[#FF7A00] shadow-[0_0_10px_#FF7A00] hidden md:block"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: isHovered ? 1.8 : isPointer ? 1.4 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 800,
          damping: 35,
          mass: 0.1,
        }}
      />
    </>
  );
};
