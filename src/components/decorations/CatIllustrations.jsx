import React from 'react';

// Standing Cute Cat (Intro State - Frame 0)
export const StandingCuteCat = () => (
  <div className="cat-graphic-container">
    <img
      src="https://media.tenor.com/v8tA7mQ_zF4AAAAC/cat-standing.gif"
      alt="Cute Kitten"
      className="cat-gif-img standing-cat"
      loading="eager"
      onError={(e) => {
        // High quality SVG fallback if offline
        e.target.onerror = null;
        e.target.src = "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Cat%20Face.png";
      }}
    />
  </div>
);

// Grumpy Angry Cat (Intro NO Reaction - Frame 1: "HOW DARE YOU!?")
export const GrumpyAngryCat = () => (
  <div className="cat-graphic-container">
    <img
      src="https://media.tenor.com/8Q_2e-W9j-wAAAAC/grumpy-cat.gif"
      alt="Grumpy Cat"
      className="cat-gif-img grumpy-cat"
      loading="eager"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Pouting%20Cat.png";
      }}
    />
  </div>
);

// Angry Punch Cat (Proposal NO Reaction - Frame 4: "Did you just say NO?")
export const AngryPunchCat = () => (
  <div className="cat-graphic-container">
    <img
      src="https://media.tenor.com/4W9p0N7W5q8AAAAC/cat-punch.gif"
      alt="Punch Cat"
      className="cat-gif-img punch-cat"
      loading="eager"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Crying%20Cat.png";
      }}
    />
  </div>
);

// Cuddling Cats (Celebration State - Frame 6)
export const CuddlingCats = () => (
  <div className="cat-graphic-container">
    <img
      src="https://media.tenor.com/W23kM2-b80sAAAAC/cats-cuddle.gif"
      alt="Cuddling Cats"
      className="cat-gif-img cuddling-cat"
      loading="eager"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Kissing%20Cat.png";
      }}
    />
  </div>
);
