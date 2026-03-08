import React from 'react';

// 3D Character Educational Role System
export const CHARACTER_ROLES = {
  SOFIA: {
    name: "Sofia",
    age: 6,
    role: "Math & Science Explorer",
    personality: "Curious, analytical, loves puzzles",
    skills: ["math", "science", "problem_solving"],
    color: "#FF69B4",
    animations: {
      thinking: "thinking_pose",
      celebrating: "jump_celebration", 
      explaining: "pointing_gesture",
      encouraging: "clapping_motion"
    }
  },
  LUCIA: {
    name: "Lucia", 
    age: 3,
    role: "Language & Creativity Guide",
    personality: "Creative, expressive, loves stories",
    skills: ["language", "art", "storytelling"],
    color: "#9370DB",
    animations: {
      storytelling: "book_reading",
      creating: "drawing_motion",
      singing: "dancing_move",
      comforting: "hug_gesture"
    }
  }
};

// Character interaction system for cognitive activities
export const createCharacterInteraction = (activityType, skill, difficulty) => {
  const character = skill.includes('math') || skill.includes('science') ? 'SOFIA' : 'LUCIA';
  
  return {
    character: CHARACTER_ROLES[character].name,
    color: CHARACTER_ROLES[character].color,
    introduction: `${CHARACTER_ROLES[character].name} is here to help with ${activityType}!`,
    guidance: getCharacterGuidance(character, skill, difficulty),
    encouragement: getEncouragementPhrase(character),
    celebration: getCelebrationMessage(character)
  };
};

const getCharacterGuidance = (character, skill, difficulty) => {
  const guides = {
    SOFIA: {
      math: "Let's count these together! One, two, three...",
      science: "Look at this interesting pattern! What do you notice?",
      problem_solving: "What happens if we try it this way? Let's think step by step!"
    },
    LUCIA: {
      language: "Let's sound out these words! B-A-T makes bat!",
      art: "What colors should we use? Red like an apple or blue like the sky?",
      storytelling: "Once upon a time, in a magical forest..."
    }
  };
  return guides[character]?.[skill] || "Let's learn something new together!";
};

const getEncouragementPhrase = (character) => {
  const encouragements = {
    SOFIA: ["You're doing great!", "Keep thinking!", "You're so smart!"],
    LUCIA: ["Wonderful job!", "You're so creative!", "Amazing work!"]
  };
  const phrases = encouragements[character] || ["Great job!", "Keep going!"];
  return phrases[Math.floor(Math.random() * phrases.length)];
};

const getCelebrationMessage = (character) => {
  return character === 'SOFIA' 
    ? "🎉 You solved it! You're a math superstar!" 
    : "🎨 Beautiful work! You're so creative!";
};
