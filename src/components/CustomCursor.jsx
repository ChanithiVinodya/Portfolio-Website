import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitters, setGlitters] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Create occasional glitters on move
      if (Math.random() > 0.2) {
        const newGlitter = {
          id: Math.random(),
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 5 + 3,
          color: ['#C4B5FD', '#F9A8D4', '#93C5FD', '#FEF9F0', '#FECACA'][Math.floor(Math.random() * 5)],
          rotate: Math.random() * 360,
        };

        setGlitters((prev) => [...prev.slice(-20), newGlitter]);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Periodically clean up old glitters
    const timer = setInterval(() => {
      setGlitters((prev) => prev.slice(1));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden hidden md:block">
        <AnimatePresence>
          {glitters.map((glitter) => (
            <motion.div
              key={glitter.id}
              initial={{ 
                opacity: 1, 
                scale: 0.2, 
                x: glitter.x, 
                y: glitter.y,
                rotate: glitter.rotate 
              }}
              animate={{ 
                opacity: 0, 
                scale: 1.2, 
                y: glitter.y + (Math.random() - 0.5) * 100, // Drift
                x: glitter.x + (Math.random() - 0.5) * 100,
                rotate: glitter.rotate + 180
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute pointer-events-none"
              style={{
                width: glitter.size,
                height: glitter.size,
                backgroundColor: glitter.color,
                borderRadius: '1px', 
                boxShadow: `0 0 8px ${glitter.color}`,
                transform: `translate(-50%, -50%)`
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Atmospheric primary glow following mouse */}
      <div 
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-lavender-300/10 dark:bg-lavender-600/5 rounded-full blur-[100px] pointer-events-none z-[0] hidden md:block"
        style={{ 
          left: `${mousePos.x}px`, 
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </>
  );
};

export default CustomCursor;
