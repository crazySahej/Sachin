import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RefreshCw, Sparkles, Share2 } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';

export const Scene7FinalReveal = ({ onRestart }) => {
  const { scene7, recipientName, senderName } = proposalConfig;

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
    >
      <div className="badge-pill">
        <Sparkles size={14} />
        <span>{scene7.badge}</span>
      </div>

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ marginBottom: '1.25rem', display: 'inline-block' }}
      >
        <span style={{ fontSize: '4rem', display: 'block', filter: 'drop-shadow(0 12px 20px rgba(225,29,72,0.4))' }}>
          ♾️❤️
        </span>
      </motion.div>

      <h1 className="scene-title" style={{ fontSize: '2.3rem', color: '#be123c' }}>
        {scene7.title}
      </h1>

      <p className="cursive-accent" style={{ marginBottom: '1.25rem' }}>
        "{scene7.subtitle}"
      </p>

      <p className="scene-subtitle" style={{ fontSize: '1rem', lineHeight: '1.7', marginBottom: '2rem' }}>
        {scene7.message}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', width: '100%', alignItems: 'center' }}>
        <motion.button
          className="btn-primary"
          onClick={onRestart}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <RefreshCw size={18} />
          <span>{scene7.restartButtonText}</span>
        </motion.button>
      </div>

      <div style={{ marginTop: '2rem', fontSize: '0.85rem', color: '#9d4edd', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}>
        <Heart size={14} fill="currentColor" color="#e11d48" />
        <span>Made with love for {recipientName || "you"}</span>
      </div>
    </motion.div>
  );
};
