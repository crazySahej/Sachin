import React, { useMemo } from 'react';

export const FloatingHearts = () => {
  // Generate random hearts configuration
  const hearts = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 95}%`,
      speed: `${8 + Math.random() * 10}s`,
      delay: `${Math.random() * 7}s`,
      size: `${16 + Math.random() * 24}px`,
      symbol: ['❤️', '💖', '💕', '💗', '✨'][Math.floor(Math.random() * 5)]
    }));
  }, []);

  return (
    <div className="floating-hearts-bg" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="bg-heart"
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
  );
};
