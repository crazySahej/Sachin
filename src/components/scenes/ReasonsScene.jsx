import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';

export const ReasonsScene = ({ onNext }) => {
  const [index, setIndex] = useState(0);
  const { reasons } = proposalConfig;
  const total = reasons.items.length;
  const current = reasons.items[index];
  const isLast = index === total - 1;

  const handleAdvance = () => {
    if (!isLast) {
      setIndex((prev) => prev + 1);
    } else {
      onNext();
    }
  };

  return (
    <motion.div
      key="reasons-scene"
      className="scene-content"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
    >
      <div className="biker-badge">
        <Heart size={13} fill="currentColor" />
        <span>{reasons.badge} • {index + 1}/{total}</span>
      </div>

      <h1 className="reel-heading-serif" style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>
        {reasons.title}
      </h1>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="reason-card"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.96 }}
          transition={{ duration: 0.32 }}
        >
          <div className="reason-emoji">{current.emoji}</div>
          <h2 className="reason-heading">{current.heading}</h2>
          <p className="reason-text">{current.text}</p>
        </motion.div>
      </AnimatePresence>

      <div className="reel-btn-group" style={{ marginTop: '1.1rem' }}>
        <button className="reel-btn" onClick={handleAdvance}>
          {isLast ? reasons.finalBtn : reasons.nextCardBtn}
        </button>
      </div>
    </motion.div>
  );
};
