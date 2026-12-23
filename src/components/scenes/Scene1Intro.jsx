import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';

export const Scene1Intro = ({ onNext }) => {
  const { scene1, recipientName } = proposalConfig;

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="badge-pill">
        <Sparkles size={14} />
        <span>{scene1.badge}</span>
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        style={{ marginBottom: '1.25rem' }}
      >
        <span style={{ fontSize: '3.5rem', display: 'inline-block' }}>💌</span>
      </motion.div>

      <h1 className="scene-title">
        {scene1.greeting.replace('handsome', recipientName || 'handsome')}
      </h1>

      <p className="scene-subtitle">
        {scene1.subheading}
      </p>

      <motion.button
        className="btn-primary"
        onClick={onNext}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <span>{scene1.buttonText}</span>
        <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  );
};
