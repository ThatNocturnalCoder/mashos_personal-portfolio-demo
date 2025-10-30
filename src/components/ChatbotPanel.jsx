import React from 'react';
import './ChatbotPanel.css';

const ChatbotPanel = ({ onClose }) => {
  return (
    <div className="chatbot-panel">
      <div className="chatbot-header">
        <h2>MashBot</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      
      <div className="chatbot-prompts">
        <button>About Me</button>
        <button>Top Projects</button>
        <button>Certifications</button>
        <button>Resume</button>
      </div>

      <div className="chatbot-input">
        <input type="text" placeholder="Ask MashBot anything..." />
      </div>
    </div>
  );
};

export default ChatbotPanel;
