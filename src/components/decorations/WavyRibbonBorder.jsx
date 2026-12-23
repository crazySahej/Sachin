import React from 'react';

export const WavyRibbonBorder = () => {
  return (
    <div className="wavy-border-container" aria-hidden="true">
      <svg
        className="wavy-svg"
        viewBox="0 0 800 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Wavy Crimson Ribbon Frame Path */}
        <path
          d="M 40 30
             Q 200 15, 400 30 T 760 30
             Q 785 200, 760 470
             Q 400 485, 40 470
             Q 15 250, 40 30 Z"
          stroke="#9e0018"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Small Heart Accents along Wavy Path */}
        {/* Top border hearts */}
        <path d="M 370 18 C 367 14 362 14 360 17 C 358 14 353 14 350 18 C 347 22 360 30 360 30 C 360 30 373 22 370 18 Z" fill="#9e0018" />
        <path d="M 388 18 C 385 14 380 14 378 17 C 376 14 371 14 368 18 C 365 22 378 30 378 30 C 378 30 391 22 388 18 Z" fill="#9e0018" stroke="#9e0018" strokeWidth="0.5" />
        <path d="M 570 24 C 567 20 562 20 560 23 C 558 20 553 20 550 24 C 547 28 560 35 560 35 C 560 35 573 28 570 24 Z" fill="#9e0018" />
        <path d="M 650 20 fill=#9e0018" />
        <path d="M 655 18 C 653 15 649 15 647 17 C 645 15 641 15 639 18 C 637 21 647 27 647 27 C 647 27 657 21 655 18 Z" fill="#9e0018" />

        {/* Right border hearts */}
        <path d="M 772 210 C 770 207 766 207 764 209 C 762 207 758 207 756 210 C 754 213 764 219 764 219 C 764 219 774 213 772 210 Z" fill="#9e0018" />
        <path d="M 780 222 C 778 219 774 219 772 221 C 770 219 766 219 764 222 C 762 225 772 231 772 231 C 772 231 782 225 780 222 Z" fill="#9e0018" />

        {/* Bottom border hearts */}
        <path d="M 320 472 C 318 469 314 469 312 471 C 310 469 306 469 304 472 C 302 475 312 481 312 481 C 312 481 322 475 320 472 Z" fill="#9e0018" />
        <path d="M 430 475 C 428 472 424 472 422 474 C 420 472 416 472 414 475 C 412 478 422 484 422 484 C 422 484 432 478 430 475 Z" fill="#9e0018" />
        <path d="M 495 479 C 493 476 489 476 487 478 C 485 476 481 476 479 479 C 477 482 487 488 487 488 C 487 488 497 482 495 479 Z" fill="#9e0018" />

        {/* Left border hearts */}
        <path d="M 125 240 C 123 237 119 237 117 239 C 115 237 111 237 109 240 C 107 243 117 249 117 249 C 117 249 127 243 125 240 Z" fill="#9e0018" />
        <path d="M 148 265 C 146 262 142 262 140 264 C 138 262 134 262 132 265 C 130 268 140 274 140 274 C 140 274 150 268 148 265 Z" fill="#9e0018" />
        <path d="M 175 285 C 173 282 169 282 167 284 C 165 282 161 282 159 285 C 157 288 167 294 167 294 C 167 294 177 288 175 285 Z" fill="#9e0018" />
      </svg>
    </div>
  );
};
