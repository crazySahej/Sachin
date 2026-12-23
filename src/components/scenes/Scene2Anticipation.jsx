import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';

export const Scene2Anticipation = ({ onNext }) => {
  const { scene2 } = proposalConfig;

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="badge-pill">
        <Heart size={14} fill="currentColor" />
        <span>{scene2.badge}</span>
      </div>

      <h2 className="scene-title" style={{ fontSize: '1.85rem' }}>
        {scene2.title}
      </h2>

      <div style={{ margin: '1.25rem 0 1.75rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {scene2.paragraphs.map((text, idx) => (
          <motion.p
            key={idx}
            className="scene-subtitle"
            style={{ margin: 0 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + idx * 0.2 }}
          >
            {text}
          </motion.p>
        ))}
      </div>

      <motion.button
        className="btn-primary"
        onClick={onNext}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <span>{scene2.buttonText}</span>
        <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  );
};
