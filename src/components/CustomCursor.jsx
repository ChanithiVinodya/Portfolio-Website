import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-lavender-400 pointer-events-none z-[100] hidden md:block"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: 'spring', damping: 20, stiffness: 150 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-softPink-400 pointer-events-none z-[100] hidden md:block"
        animate={{ x: mousePos.x - 4, y: mousePos.y - 4 }}
        transition={{ type: 'spring', damping: 30, stiffness: 250 }}
      />
      <div 
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-lavender-300/10 dark:bg-lavender-600/5 rounded-full blur-[100px] pointer-events-none z-[0] hidden md:block translate-x-[-50%] translate-y-[-50%]"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />
    </>
  );
};

export default CustomCursor;
