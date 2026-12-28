import React from "react";
import "./ChatBubble.css";

export function ChatBubble({ direction = "Incoming", position = "Single", author, message,
  image, time, reactions = [] }) {
  const footer = reactions.length > 0 || time;
  return (
    <div className="chat-bubble" data-direction={direction} data-position={position}
      data-image={!!image}>
      {image && <img className="chat-image" src={image.src} alt={image.alt} />}
      <div className="chat-body">
        {author && <span className="chat-author">{author}</span>}
        <div className="chat-message">{message}</div>
        {footer && (
          <div className="chat-footer">
            {reactions.length > 0 && (
              <div className="chat-reactions">
                {reactions.slice(0, 3).map(({ emoji, count }, index) => (
                  <span className="chat-reaction" key={index}>
                    <span>{emoji}</span>{count}
                  </span>
                ))}
              </div>
            )}
            {time && <time>{time}</time>}
          </div>
        )}
      </div>
    </div>
  );
}
