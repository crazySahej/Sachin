import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import { LaptopFrame } from './components/decorations/LaptopFrame';
import { WavyRibbonBorder } from './components/decorations/WavyRibbonBorder';
import { RedBow } from './components/decorations/RedBow';
import { RoseBouquet } from './components/decorations/RoseBouquet';
import { MusicPlayer } from './components/MusicPlayer';

import { IntroScene } from './components/scenes/IntroScene';
import { PitStopScene } from './components/scenes/PitStopScene';
import { ReasonsScene } from './components/scenes/ReasonsScene';
import { ProposalScene } from './components/scenes/ProposalScene';
import { CelebrationScene } from './components/scenes/CelebrationScene';
import { LoveLetterModal } from './components/scenes/LoveLetterModal';

export default function App() {
  const [currentScene, setCurrentScene] = useState(1);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleInteraction = () => {
    if (!hasInteracted) setHasInteracted(true);
  };

  const goToScene = (sceneNumber) => {
    handleInteraction();
    setCurrentScene(sceneNumber);
  };

  const handleRestart = () => {
    setCurrentScene(1);
  };

  return (
    <LaptopFrame>
      {/* Sound Controller */}
      <MusicPlayer
        isPlaying={isPlayingMusic}
        setIsPlaying={setIsPlayingMusic}
        hasInteracted={hasInteracted}
      />

      {/* Decorative Wavy Heart Ribbon Frame */}
      <WavyRibbonBorder />

      {/* Top-Left Satin Red Bow */}
      <RedBow />

      {/* Bottom-Right Wrapped Rose Bouquet */}
      <RoseBouquet />

      {/* Dynamic 6-Stage Route Progress Indicator */}
      <div className="route-progress" aria-label="Journey progress">
        {[1, 2, 3, 4, 5, 6].map((step) => (
          <div
            key={step}
            className={`route-dot ${currentScene >= step ? 'active' : ''} ${currentScene === step ? 'current' : ''}`}
          />
        ))}
      </div>

      {/* Interactive Scenes */}
      <AnimatePresence mode="wait">
        {currentScene === 1 && (
          <IntroScene key="intro" onYes={() => goToScene(2)} />
        )}

        {currentScene === 2 && (
          <PitStopScene key="pitstop" onNext={() => goToScene(3)} />
        )}

        {currentScene === 3 && (
          <ReasonsScene key="reasons" onNext={() => goToScene(4)} />
        )}

        {currentScene === 4 && (
          <ProposalScene key="proposal" onYes={() => goToScene(5)} />
        )}

        {currentScene === 5 && (
          <CelebrationScene key="celebration" onOpenLetter={() => goToScene(6)} />
        )}
      </AnimatePresence>

      {/* Stage 6: Love Letter Modal Overlay */}
      <AnimatePresence>
        {currentScene === 6 && (
          <LoveLetterModal key="letter" onRestart={handleRestart} />
        )}
      </AnimatePresence>
    </LaptopFrame>
  );
}
