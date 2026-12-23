import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const RunawayNoButton = ({ initialText, responses = [] }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [dodgeCount, setDodgeCount] = useState(0);

  const moveButton = () => {
    // Generate random distance within a safe viewport box
    const maxOffset = Math.min(140, Math.max(80, window.innerWidth * 0.25));
    
    // Pick directions (prevent button from flying off screen completely)
    const randomX = (Math.random() - 0.5) * maxOffset * 2;
    const randomY = (Math.random() - 0.5) * maxOffset * 1.5;

    setPosition({ x: randomX, y: randomY });
    setDodgeCount((prev) => prev + 1);

    if (responses.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % responses.length);
    }
  };

  const currentText = currentIndex === -1 ? initialText : responses[currentIndex];

  return (
    <motion.button
      className="btn-no-runaway"
      animate={{
        x: position.x,
        y: position.y,
        scale: Math.max(0.75, 1 - dodgeCount * 0.04)
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onMouseEnter={moveButton}
      onTouchStart={(e) => {
        e.preventDefault();
        moveButton();
      }}
      onClick={moveButton}
      type="button"
    >
      {currentText}
    </motion.button>
  );
};
