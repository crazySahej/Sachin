import React, { useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { proposalConfig } from '../../config/proposalConfig';
import { CuddlingCats } from '../decorations/CatIllustrations';

export const CelebrationScene = ({ onOpenLetter }) => {
  const { celebration } = proposalConfig;

  useEffect(() => {
    const colors = ['#9e0018', '#ff4d6d', '#ffd166', '#ffffff'];
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 },
      colors
    });

    const timer = setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.65 },
        colors
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.65 },
        colors
      });
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  // Generate floating background rain hearts matching Reel Frame 6
  const rainHearts = useMemo(() => {
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 92}%`,
      speed: `${3 + Math.random() * 4}s`,
      delay: `${Math.random() * 3}s`,
      size: `${14 + Math.random() * 18}px`,
      symbol: ['❤️', '💖', '💕'][Math.floor(Math.random() * 3)]
    }));
  }, []);

  return (
    <motion.div
      className="scene-content"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Floating Rain Hearts */}
      <div className="floating-heart-rain">
        {rainHearts.map((h) => (
          <span
            key={h.id}
            className="rain-heart"
            style={{
              '--left': h.left,
              '--speed': h.speed,
              '--delay': h.delay,
              '--size': h.size,
            }}
          >
            {h.symbol}
          </span>
        ))}
      </div>

      <CuddlingCats />

      <h1 className="reel-heading-serif" style={{ fontSize: '2.4rem' }}>
        {celebration.title}
      </h1>

      <p className="reel-body-text" style={{ margin: '0.5rem 0 1.5rem 0', fontSize: '1.1rem' }}>
        {celebration.subtext}
      </p>

      <button className="reel-btn" onClick={onOpenLetter}>
        {celebration.openLetterBtn}
      </button>
    </motion.div>
  );
};
