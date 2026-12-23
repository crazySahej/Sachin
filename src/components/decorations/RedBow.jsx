import React from 'react';

export const RedBow = () => {
  return (
    <div className="red-bow-wrapper" aria-hidden="true">
      <svg
        width="160"
        height="180"
        viewBox="0 0 160 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="red-bow-svg"
      >
        <defs>
          <linearGradient id="bowRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d90429" />
            <stop offset="50%" stopColor="#9e0018" />
            <stop offset="100%" stopColor="#54000c" />
          </linearGradient>
          <linearGradient id="bowKnotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef233c" />
            <stop offset="100%" stopColor="#800000" />
          </linearGradient>
          <filter id="bowShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="3" dy="8" stdDeviation="6" floodColor="#3a0007" floodOpacity="0.45" />
          </filter>
        </defs>

        <g filter="url(#bowShadow)">
          {/* Left Ribbon Tail */}
          <path
            d="M 65 75 Q 35 120 15 170 Q 30 160 45 145 Q 60 115 75 80 Z"
            fill="url(#bowRedGrad)"
          />
          {/* Right Ribbon Tail */}
          <path
            d="M 85 75 Q 110 120 135 165 Q 120 155 105 140 Q 88 115 78 80 Z"
            fill="url(#bowRedGrad)"
          />

          {/* Left Loop */}
          <path
            d="M 70 70 C 20 40 10 10 50 15 C 70 18 75 55 70 70 Z"
            fill="url(#bowRedGrad)"
            stroke="#800000"
            strokeWidth="1.5"
          />
          {/* Left Inner Fold Shadow */}
          <path
            d="M 65 65 C 35 45 25 25 50 22 Q 62 30 65 65 Z"
            fill="#6b000b"
            opacity="0.6"
          />

          {/* Right Loop */}
          <path
            d="M 80 70 C 130 40 140 10 100 15 C 80 18 75 55 80 70 Z"
            fill="url(#bowRedGrad)"
            stroke="#800000"
            strokeWidth="1.5"
          />
          {/* Right Inner Fold Shadow */}
          <path
            d="M 85 65 C 115 45 125 25 100 22 Q 88 30 85 65 Z"
            fill="#6b000b"
            opacity="0.6"
          />

          {/* Center Knot */}
          <ellipse
            cx="75"
            cy="70"
            rx="14"
            ry="11"
            fill="url(#bowKnotGrad)"
            stroke="#54000c"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    </div>
  );
};
