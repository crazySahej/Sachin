import React from 'react';

export const LaptopFrame = ({ children }) => {
  return (
    <div className="reel-canvas">
      {/* Top Header Banner */}
      <header className="reel-header-text">
        <span>A special pit stop made just for Sachin 🏍️❤️</span>
      </header>

      {/* Laptop Device Mockup */}
      <div className="laptop-mockup-wrapper">
        <div className="laptop-top-bezel">
          <div className="webcam-dot" />
        </div>

        {/* Laptop Screen Display Area */}
        <div className="laptop-screen">
          {children}
        </div>

        {/* Laptop Base Stand */}
        <div className="laptop-bottom-base">
          <div className="laptop-notch" />
        </div>
      </div>

      {/* Bottom Footer Tag */}
      <footer className="reel-footer-text">
        <span>Made with love for my favorite rider ❤️</span>
      </footer>
    </div>
  );
};
