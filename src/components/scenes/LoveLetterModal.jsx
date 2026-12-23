import React from 'react';
import { motion } from 'framer-motion';
import { proposalConfig } from '../../config/proposalConfig';

export const LoveLetterModal = ({ onRestart }) => {
  const { letter, recipientName, senderName } = proposalConfig;

  return (
    <motion.div
      className="letter-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="letter-modal-paper"
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.9 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
      >
        <div className="letter-salutation-text">
          {letter.salutation.replace('My Love', recipientName || 'My Love')}
        </div>

        <div className="letter-body">
          {letter.paragraphs.map((p, idx) => (
            <p key={idx} className="letter-paragraph">
              {p}
            </p>
          ))}
        </div>

        <div className="letter-closing-block">
          <p className="letter-paragraph" style={{ marginBottom: '0.2rem', fontWeight: 600 }}>
            {letter.closing}
          </p>
          <div className="letter-signature-text">
            {letter.signature.replace('With all my love', senderName || 'With all my love')}
          </div>
        </div>

        <div style={{ marginTop: '1.75rem' }}>
          <button className="reel-btn" onClick={onRestart}>
            {letter.replayBtn}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
