import React, { useRef, useEffect } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { proposalConfig } from '../config/proposalConfig';

export const MusicPlayer = ({ isPlaying, setIsPlaying, hasInteracted }) => {
  const audioRef = useRef(null);
  const { music } = proposalConfig;

  useEffect(() => {
    if (music.enabled && hasInteracted && music.autoplayOnFirstClick && !isPlaying) {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => console.log('Autoplay audio deferred:', err));
      }
    }
  }, [hasInteracted, music.enabled, music.autoplayOnFirstClick, isPlaying, setIsPlaying]);

  if (!music.enabled) return null;

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log('Play failed:', err));
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={music.src}
        loop
        preload="auto"
      />
      <button
        className="music-control-float"
        onClick={toggleMusic}
        title={isPlaying ? "Mute music" : "Play romantic music"}
        aria-label="Toggle background music"
      >
        {isPlaying ? (
          <>
            <div className="music-equalizer">
              <span className="eq-bar"></span>
              <span className="eq-bar"></span>
              <span className="eq-bar"></span>
            </div>
            <span>{music.title || "Music On"}</span>
          </>
        ) : (
          <>
            <VolumeX size={16} />
            <span>Play Music</span>
          </>
        )}
      </button>
    </>
  );
};
