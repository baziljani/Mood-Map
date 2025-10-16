import React from "react";
import "./EmojiButton.css";

function EmojiButton({ emoji }) {
  const handleSelect = (e) => {
    document
      .querySelectorAll(".emoji-btn")
      .forEach((btn) => btn.classList.remove("emoji-selected"));
    e.currentTarget.classList.add("emoji-selected");
  };

  return (
    <button onClick={handleSelect} className="emoji-btn">
      {emoji}
    </button>
  );
}

export default EmojiButton;
