import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bike, Heart } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';
import { AngryPunchCat } from '../decorations/CatIllustrations';

export const ProposalScene = ({ onYes }) => {
  const [showNoReaction, setShowNoReaction] = useState(false);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const { proposal } = proposalConfig;

  const excuses = proposal.dodgingExcuses || [];

  const handleNoDodge = () => {
    // Allow fallback reaction after 6 dodges if user still catches it
    if (dodgeCount >= 6) {
      setShowNoReaction(true);
      return;
    }

    const isMobile = window.innerWidth <= 600;
    const maxX = isMobile ? 65 : Math.min(135, Math.max(75, window.innerWidth * 0.18));
    const maxY = isMobile ? 45 : 65;

    const nextX = (Math.random() - 0.5) * maxX * 2;
    const nextY = (Math.random() - 0.5) * maxY * 2;

    setNoOffset({ x: nextX, y: nextY });
    setDodgeCount((prev) => prev + 1);
  };

  const currentNoText =
    dodgeCount === 0 || excuses.length === 0
      ? proposal.noBtn
      : excuses[(dodgeCount - 1) % excuses.length];

  const yesScale = Math.min(1.28, 1 + dodgeCount * 0.045);

  return (
    <AnimatePresence mode="wait">
      {!showNoReaction ? (
        <motion.div
          key="proposal-main"
          className="scene-content"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4 }}
        >
          {proposal.badge && (
            <motion.div
              className="biker-badge"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Bike size={15} />
              <span>{proposal.badge}</span>
              <Heart size={13} fill="currentColor" />
            </motion.div>
          )}

          <h1 className="reel-script-heading">
            {proposal.question}
          </h1>

          <div className="reel-btn-group" style={{ position: 'relative', minHeight: '56px' }}>
            <motion.button
              className="reel-btn reel-btn-yes"
              onClick={onYes}
              animate={{ scale: yesScale }}
              whileHover={{ scale: yesScale * 1.05 }}
              whileTap={{ scale: yesScale * 0.95 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            >
              {proposal.yesBtn}
            </motion.button>

            <motion.button
              className="reel-btn reel-btn-no-dodge"
              animate={{
                x: noOffset.x,
                y: noOffset.y,
                scale: Math.max(0.8, 1 - dodgeCount * 0.03)
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              onMouseEnter={handleNoDodge}
              onClick={handleNoDodge}
              type="button"
            >
              {currentNoText}
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="proposal-no-reaction"
          className="scene-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4 }}
        >
          <AngryPunchCat />

          <h2 className="reel-heading-serif" style={{ fontSize: '2.05rem', color: '#8a0014' }}>
            {proposal.noReaction.heading}
          </h2>

          {proposal.noReaction.subtext && (
            <p className="reel-body-text" style={{ marginBottom: '1rem', fontSize: '1rem' }}>
              {proposal.noReaction.subtext}
            </p>
          )}

          <div className="reel-btn-group" style={{ marginTop: '1rem' }}>
            <button
              className="reel-btn"
              onClick={() => {
                setShowNoReaction(false);
                setDodgeCount(0);
                setNoOffset({ x: 0, y: 0 });
              }}
            >
              {proposal.noReaction.backBtn}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
