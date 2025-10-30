// components/apps/AboutMansha.jsx
import React from 'react';
import './AboutMansha.css';
import manshaImg from '../assets/mansha.png'; // make sure this is transparent PNG

const AboutMansha = () => {
  return (
    <div className="about-mansha-container">
      <img src={manshaImg} alt="Mansha" className="mansha-img" />
    </div>
  );
};

export default AboutMansha;
