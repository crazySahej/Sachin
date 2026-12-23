import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';

export const Scene4YesCelebration = ({ onNext }) => {
  const { scene4 } = proposalConfig;

  useEffect(() => {
    // Fire confetti cannon
    const count = 200;
    const defaults = {
      origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#f43f5e', '#fb7185', '#fda4af', '#fbbf24']
    });
    fire(0.2, {
      spread: 60,
      colors: ['#ffffff', '#f43f5e', '#e11d48']
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, []);

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 150 }}
    >
      <div className="badge-pill">
        <Sparkles size={14} />
        <span>{scene4.badge}</span>
      </div>

      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
        style={{ marginBottom: '1rem', display: 'inline-block' }}
      >
        <span style={{ fontSize: '4.5rem', display: 'block' }}>🎉🥳💖</span>
      </motion.div>

      <h1 className="scene-title" style={{ fontSize: '2.1rem', color: '#be123c' }}>
        {scene4.headline}
      </h1>

      <p className="scene-subtitle" style={{ fontSize: '1.1rem', margin: '1rem 0 2rem 0' }}>
        {scene4.subtext}
      </p>

      <motion.button
        className="btn-primary"
        onClick={onNext}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>{scene4.buttonText}</span>
        <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  );
};
