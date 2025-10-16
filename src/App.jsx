import React, { useState } from "react";
import Canvas from "./components/Canvas.jsx";
import EmojiButton from "./components/EmojiButton.jsx";
import MoodIndicator from "./components/MoodIndicator.jsx";
import "./App.css";

function App() {
  const [emojis, setEmojis] = useState([]);
  const [moodColor, setMoodColor] = useState("#e0f7fa");

  // Add emoji when clicking the canvas
  const addEmoji = (emoji, x, y) => {
    const newEmoji = { id: Date.now(), emoji, x, y };
    const allEmojis = [...emojis, newEmoji];
    setEmojis(allEmojis);

    // Change background color depending on number of emojis
    const count = allEmojis.length;
    if (count < 5) setMoodColor("#e0f7fa");
    else if (count < 10) setMoodColor("#d1f7d6");
    else if (count < 15) setMoodColor("#fff8b5");
    else setMoodColor("#ffd6e0");
  };

  return (
    <div className="app" style={{ backgroundColor: moodColor }}>
      <h1 className="title">🎨 FeelCanvas</h1>
      <p className="subtitle">Click on the canvas to drop your mood!</p>

      <Canvas emojis={emojis} addEmoji={addEmoji} />

      <div className="emoji-bar">
        <EmojiButton emoji="😊" />
        <EmojiButton emoji="😡" />
        <EmojiButton emoji="😴" />
        <EmojiButton emoji="😍" />
        <EmojiButton emoji="😎" />
      </div>

      <MoodIndicator count={emojis.length} />
    </div>
  );
}

export default App;
