import React from "react";
import "./MoodIndicator.css";

function MoodIndicator({ count }) {
  let moodText = "Let's begin!";
  if (count > 3) moodText = "Nice vibes 💫";
  if (count > 7) moodText = "Colorful mood 🌈";
  if (count > 12) moodText = "Mood Explosion 🎉";

  return (
    <div className="mood-indicator">
      <p>Total Emojis: {count}</p>
      <p>{moodText}</p>
    </div>
  );
}

export default MoodIndicator;
