// src/components/FloatingRobot.jsx
import React from 'react';
import './FloatingRobot.css';

const FloatingRobot = ({ visible, onClick }) => {
  return (
    <div className={`robot-genie-container ${visible ? 'visible' : ''}`} onClick={onClick}>
      <div className="robot-aura"></div>
      
      <img src="/assets/robot.png" alt="AI Robot Assistant" className="robot-image" />
      
      {/* Floating message beside face */}
      <div className="robot-msg-beside">Hello, need a guide?</div>
    </div>
  );
};

export default FloatingRobot;
