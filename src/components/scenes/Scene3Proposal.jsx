import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';
import { RunawayNoButton } from '../RunawayNoButton';

export const Scene3Proposal = ({ onYes }) => {
  const { scene3 } = proposalConfig;

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
      style={{ overflow: 'visible' }} // Allow runaway button to slide around smoothly
    >
      <div className="badge-pill">
        <Sparkles size={14} />
        <span>{scene3.badge}</span>
      </div>

      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        style={{ marginBottom: '1rem', display: 'inline-block' }}
      >
        <span style={{ fontSize: '4.5rem', display: 'block', filter: 'drop-shadow(0 10px 15px rgba(244,63,94,0.3))' }}>
          💖
        </span>
      </motion.div>

      <h2 className="scene-title" style={{ fontSize: '2.1rem', color: '#be123c' }}>
        {scene3.question}
      </h2>

      <p className="scene-subtitle" style={{ fontSize: '0.95rem', marginBottom: '2rem' }}>
        {scene3.subtext}
      </p>

      {/* Buttons Container */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        minHeight: '120px'
      }}>
        <motion.button
          className="btn-primary"
          onClick={onYes}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          style={{
            fontSize: '1.25rem',
            padding: '1.1rem 2.25rem',
            boxShadow: '0 12px 30px rgba(225, 29, 72, 0.45)',
            width: '100%',
            maxWidth: '280px'
          }}
        >
          <Heart size={22} fill="currentColor" />
          <span>{scene3.yesButtonText}</span>
        </motion.button>

        <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
          <RunawayNoButton
            initialText={scene3.noButtonText}
            responses={scene3.noButtonResponses}
          />
        </div>
      </div>
    </motion.div>
  );
};
