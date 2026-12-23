import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowRight, Heart } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';

export const Scene5Memories = ({ onNext }) => {
  const { scene5 } = proposalConfig;

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ maxWidth: '620px' }} // Slightly wider for memories grid
    >
      <div className="badge-pill">
        <Camera size={14} />
        <span>{scene5.badge}</span>
      </div>

      <h2 className="scene-title" style={{ fontSize: '1.9rem' }}>
        {scene5.title}
      </h2>

      <p className="scene-subtitle" style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>
        {scene5.subtitle}
      </p>

      {/* Memories Grid */}
      <div className="memories-grid">
        {scene5.memories.map((m, idx) => (
          <motion.div
            key={m.id}
            className="memory-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + idx * 0.15 }}
          >
            <div className="memory-img-wrapper">
              <img src={m.image} alt={m.caption} className="memory-img" loading="lazy" />
              {m.date && <div className="memory-tag">{m.date}</div>}
            </div>
            <p className="memory-caption">{m.caption}</p>
          </motion.div>
        ))}
      </div>

      <motion.button
        className="btn-primary"
        onClick={onNext}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        style={{ marginTop: '0.5rem' }}
      >
        <span>{scene5.buttonText}</span>
        <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  );
};
