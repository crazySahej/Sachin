import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { proposalConfig } from '../../config/proposalConfig';
import { StandingCuteCat, GrumpyAngryCat } from '../decorations/CatIllustrations';

export const IntroScene = ({ onYes }) => {
  const [showNoReaction, setShowNoReaction] = useState(false);
  const { intro } = proposalConfig;

  return (
    <AnimatePresence mode="wait">
      {!showNoReaction ? (
        <motion.div
          key="intro-main"
          className="scene-content"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4 }}
        >
          <StandingCuteCat />

          <h1 className="reel-heading-serif">{intro.greeting}</h1>

          <p className="reel-body-text">{intro.question}</p>

          <div className="reel-btn-group">
            <button className="reel-btn" onClick={onYes}>
              {intro.yesBtn}
            </button>

            <button
              className="reel-btn"
              onClick={() => setShowNoReaction(true)}
            >
              {intro.noBtn}
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="intro-no-reaction"
          className="scene-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4 }}
        >
          <GrumpyAngryCat />

          <h1 className="reel-heading-serif" style={{ color: '#8a0014', fontSize: '2.2rem' }}>
            {intro.noReaction.heading}
          </h1>

          {intro.noReaction.subtext && (
            <p className="reel-body-text" style={{ marginBottom: '1rem', fontSize: '1.05rem' }}>
              {intro.noReaction.subtext}
            </p>
          )}

          <div className="reel-btn-group" style={{ marginTop: '1rem' }}>
            <button
              className="reel-btn"
              onClick={() => setShowNoReaction(false)}
            >
              {intro.noReaction.backBtn}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
