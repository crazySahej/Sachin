// ============================================================================
// ROMANTIC PROPOSAL CONFIGURATION — CUSTOMIZED FOR SACHIN 🏍️❤️
// Edit any text, excuses, or letter paragraphs below anytime!
// ============================================================================

export const proposalConfig = {
  // 1. PERSONAL INFORMATION
  recipientName: "Sachin",
  senderName: "Forever Yours",

  // 2. BACKGROUND MUSIC
  music: {
    enabled: true,
    autoplayOnFirstClick: true,
    src: "./snowman.mp3",
    title: "Snowman - Sia ⛄❤️"
  },

  // 3. SCENE 1 — INTRO / GREETING
  intro: {
    greeting: "Heyy Sachin! 🏍️",
    question: "I made a little pit stop just for you.\nReady to take a ride through this?",
    yesBtn: "LET'S RIDE ❤️",
    noBtn: "NO",
    noReaction: {
      heading: "WHOA, HIT THE BRAKES! 🛑",
      subtext: "You can't just ride past this one, Sachin!",
      backBtn: "TURN AROUND ↩️"
    }
  },

  // 3.5. SCENE 2 — PIT STOP / RIDE VIBE PICKER
  pitStop: {
    badge: "Stop 1 • Gear Up",
    title: "First, pick our ideal ride:",
    options: [
      {
        id: "midnight",
        label: "🌙 Midnight Highway",
        reply: "Just headlights, cool breeze, and you. My favorite kind of therapy. ❤️"
      },
      {
        id: "coffee",
        label: "☕ Coffee & Detours",
        reply: "Getting lost on purpose with you sounds like the best plan ever. ✨"
      },
      {
        id: "sunrise",
        label: "🌅 Sunrise Cruise",
        reply: "Chasing the sunrise behind you on the bike? Say less, Sachin. 🏍️"
      }
    ],
    continueBtn: "Keep Riding →"
  },

  // 3.8. SCENE 3 — 3 REASONS WHY YOU
  reasons: {
    badge: "Stop 2 • Confession",
    title: "Why my heart chose you, Sachin",
    items: [
      {
        emoji: "🏍️",
        heading: "Your Effortless Cool",
        text: "You look incredible on your bike, but honestly, it's the quiet confidence and kindness underneath the helmet that gets me every time."
      },
      {
        emoji: "😊",
        heading: "That Smile",
        text: "One look at you smiling and my whole day instantly feels lighter—no matter how chaotic things were a minute ago."
      },
      {
        emoji: "🛡️",
        heading: "How Safe You Make Me Feel",
        text: "With you, every detour feels right. You're the person I want beside me on every road ahead."
      }
    ],
    nextCardBtn: "Next Reason →",
    finalBtn: "One Last Stop... ❤️"
  },

  // 4. SCENE 4 — THE PROPOSAL QUESTION
  proposal: {
    badge: "Next Stop: Forever",
    question: "Will you be my\nBoyfriend, Sachin?",
    yesBtn: "Of course! ❤️",
    noBtn: "NOPE",
    // Dynamic dodging excuses when hovering/tapping NOPE
    dodgingExcuses: [
      "Brakes failed! 🏍️",
      "Wrong turn! 🚧",
      "Speed limit: YES only",
      "Nice try, rider 😎",
      "Out of fuel! ⛽",
      "Pillion seat's taken ❤️"
    ],
    noReaction: {
      heading: "Did you really just click NO?!",
      subtext: "System override: only YES is street-legal.",
      backBtn: "GO BACK! 👆"
    }
  },

  // 5. SCENE 3 — CHEERS / CELEBRATION
  celebration: {
    title: "Cheers to Us, Sachin! 🥂",
    subtext: "Official co-pilot unlocked. Wait — there's one more thing <3",
    openLetterBtn: "Open Letter 💌"
  },

  // 6. SCENE 4 — LOVE LETTER
  letter: {
    salutation: "Dear Sachin,",
    paragraphs: [
      "You said yes... and just like that, my favorite adventure officially began. ❤️",
      "Whether it's the way my heart races every time I see you, the warmth behind your smile, or how effortlessly you make every moment feel lighter — you're my favorite person to ride through life with.",
      "I can't wait for all the miles ahead of us: the late-night drives, the random detours, the endless laughter, and every quiet moment in between. Always save the back seat for me.",
      "Here's to us, Sachin — my favorite rider, my safe place, and now, officially my boyfriend. ❤️🏍️✨"
    ],
    closing: "Always rooting for us,",
    signature: "With all my love 💕",
    replayBtn: "Ride again ❤️"
  }
};
