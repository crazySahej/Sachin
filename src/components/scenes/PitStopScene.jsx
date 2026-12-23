import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Sparkles } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';

export const PitStopScene = ({ onNext }) => {
  const [selectedId, setSelectedId] = useState(null);
  const { pitStop } = proposalConfig;

  const selectedOption = pitStop.options.find((opt) => opt.id === selectedId);

  return (
    <motion.div
      key="pitstop-scene"
      className="scene-content"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
    >
      <div className="biker-badge">
        <Compass size={14} />
        <span>{pitStop.badge}</span>
      </div>

      <h1 className="reel-heading-serif" style={{ fontSize: '1.95rem', marginBottom: '1rem' }}>
        {pitStop.title}
      </h1>

      <div className="pitstop-options">
        {pitStop.options.map((opt) => {
          const isSelected = opt.id === selectedId;
          return (
            <motion.button
              key={opt.id}
              type="button"
              className={`pitstop-card ${isSelected ? 'selected' : ''}`}
              onClick={() => setSelectedId(opt.id)}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              {opt.label}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {selectedOption ? (
          <motion.div
            key={selectedOption.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            style={{ marginTop: '1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <p className="pitstop-reply">
              <Sparkles size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: '-2px' }} />
              {selectedOption.reply}
            </p>
            <button className="reel-btn" onClick={onNext} style={{ marginTop: '0.85rem' }}>
              {pitStop.continueBtn}
            </button>
          </motion.div>
        ) : (
          <p className="pitstop-hint">Tap a route to continue 🏍️</p>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
