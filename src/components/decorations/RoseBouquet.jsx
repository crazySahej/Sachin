import React from 'react';

export const RoseBouquet = () => {
  return (
    <div className="rose-bouquet-wrapper" aria-hidden="true">
      <svg
        width="190"
        height="200"
        viewBox="0 0 190 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rose-bouquet-svg"
      >
        <defs>
          <linearGradient id="roseWrap" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2b2b2b" />
            <stop offset="100%" stopColor="#121212" />
          </linearGradient>
          <linearGradient id="rosePaperInner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ded5c4" />
            <stop offset="100%" stopColor="#b5aa96" />
          </linearGradient>
          <radialGradient id="roseBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff2e4c" />
            <stop offset="70%" stopColor="#be092b" />
            <stop offset="100%" stopColor="#600010" />
          </radialGradient>
          <filter id="bouquetShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="-4" dy="6" stdDeviation="6" floodColor="#2a0005" floodOpacity="0.4" />
          </filter>
        </defs>

        <g filter="url(#bouquetShadow)">
          {/* Stem bundle bottom */}
          <path d="M 85 160 L 75 195 L 90 198 L 98 165 Z" fill="#2d4a1d" />
          <path d="M 95 160 L 90 195 L 105 193 L 108 165 Z" fill="#1b3310" />

          {/* Paper wrapping backing */}
          <path d="M 40 100 L 15 50 L 95 90 Z" fill="url(#rosePaperInner)" />
          <path d="M 140 100 L 175 45 L 95 90 Z" fill="url(#rosePaperInner)" />

          {/* Black Outer Wrapping */}
          <path
            d="M 25 80 L 85 165 L 105 165 L 165 75 C 130 90 95 95 25 80 Z"
            fill="url(#roseWrap)"
            stroke="#1a1a1a"
            strokeWidth="2"
          />

          {/* Black Knot/Ribbon Tie */}
          <rect x="80" y="152" width="30" height="10" rx="3" fill="#0d0d0d" />
          <path d="M 85 160 Q 75 175 70 185" stroke="#0d0d0d" strokeWidth="3" />
          <path d="M 105 160 Q 115 175 120 185" stroke="#0d0d0d" strokeWidth="3" />

          {/* Rose Blooms Group */}
          {/* Rose 1 */}
          <circle cx="65" cy="55" r="16" fill="url(#roseBloom)" />
          <path d="M 60 50 C 65 44 72 50 67 56" stroke="#ff758c" strokeWidth="1.5" fill="none" />
          {/* Rose 2 */}
          <circle cx="95" cy="45" r="18" fill="url(#roseBloom)" />
          <path d="M 90 40 C 95 34 102 40 97 46" stroke="#ff758c" strokeWidth="1.5" fill="none" />
          {/* Rose 3 */}
          <circle cx="125" cy="55" r="16" fill="url(#roseBloom)" />
          <path d="M 120 50 C 125 44 132 50 127 56" stroke="#ff758c" strokeWidth="1.5" fill="none" />
          {/* Rose 4 */}
          <circle cx="50" cy="72" r="14" fill="url(#roseBloom)" />
          {/* Rose 5 */}
          <circle cx="80" cy="68" r="17" fill="url(#roseBloom)" />
          <path d="M 75 63 C 80 57 87 63 82 69" stroke="#ff758c" strokeWidth="1.5" fill="none" />
          {/* Rose 6 */}
          <circle cx="110" cy="68" r="17" fill="url(#roseBloom)" />
          <path d="M 105 63 C 110 57 117 63 112 69" stroke="#ff758c" strokeWidth="1.5" fill="none" />
          {/* Rose 7 */}
          <circle cx="140" cy="72" r="14" fill="url(#roseBloom)" />
          {/* Center Rose */}
          <circle cx="95" cy="75" r="15" fill="url(#roseBloom)" />
          <path d="M 90 70 C 95 64 102 70 97 76" stroke="#ff758c" strokeWidth="1.5" fill="none" />

          {/* Green Leaves */}
          <path d="M 35 60 Q 42 45 55 52 Z" fill="#2d5a27" />
          <path d="M 155 60 Q 148 45 135 52 Z" fill="#2d5a27" />
          <path d="M 95 28 Q 105 20 102 36 Z" fill="#1e3d1a" />
        </g>
      </svg>
    </div>
  );
};
