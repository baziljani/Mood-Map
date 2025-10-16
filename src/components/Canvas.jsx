import React from "react";
import { motion } from "framer-motion";
import "./Canvas.css";

function Canvas({ emojis, addEmoji }) {
  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const selected = document.querySelector(".emoji-selected");
    if (selected) {
      addEmoji(selected.innerText, x, y);
    }
  };

  return (
    <div className="canvas" onClick={handleClick}>
      {emojis.map((item) => (
        <motion.div
          key={item.id}
          className="emoji"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ left: item.x, top: item.y }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}

export default Canvas;
