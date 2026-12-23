import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Heart } from 'lucide-react';
import { proposalConfig } from '../../config/proposalConfig';

export const Scene6LoveLetter = ({ onNext }) => {
  const { scene6, recipientName, senderName } = proposalConfig;

  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="badge-pill">
        <Mail size={14} />
        <span>{scene6.badge}</span>
      </div>

      <h2 className="scene-title" style={{ fontSize: '1.9rem' }}>
        {scene6.title}
      </h2>

      {/* Styled Letter Paper */}
      <div className="letter-paper">
        <div className="letter-salutation">
          {scene6.salutation.replace("[Boyfriend's Name]", recipientName || "My Love")}
        </div>

        <div className="letter-body">
          {scene6.paragraphs.map((p, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + idx * 0.2 }}
            >
              {p}
            </motion.p>
          ))}
        </div>

        <div className="letter-signature-block">
          <div className="letter-closing">{scene6.closing}</div>
          <div className="letter-signature">
            {scene6.signature.replace("[Your Name]", senderName || "Yours Always")}
          </div>
        </div>
      </div>

      <motion.button
        className="btn-primary"
        onClick={onNext}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <span>{scene6.buttonText}</span>
        <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  );
};
