import React from 'react';
import { Wifi, BatteryFull, Sun, Search } from 'lucide-react';
import '../layout/MainLayout.css';

const SvgTray = ({ currentTime, currentDate }) => {
  return (
    <>
      {/* Hover trigger zone on white date */}
      <div className="hover-zone">
        <div className="date-display">
          <div className="month-white">{currentDate.month}</div>
          <div className="day-white">{currentDate.day} {currentDate.year}</div>
        </div>
      </div>

      {/* Black tray sliding from top */}
      <div className="tray-wrapper">
        <svg
          className="tray-svg"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,0 C240,200 480,500 720,300 C960,100 1200,500 1440,0 Z"
            fill="rgba(0, 0, 0, 0.85)"
            stroke="#00f0ff"
            strokeWidth="1.2"
          />
        </svg>

        {/* Icons + cyan date + time */}
        <div className="tray-content">
          <div className="left-icons">
            <Wifi size={20} className="icon" />
            <BatteryFull size={20} className="icon" />
          </div>

          <div className="center-info">
            <div className="month-cyan">{currentDate.month}</div>
            <div className="day-cyan">{currentDate.day} {currentDate.year}</div>
            <div className="time-cyan">{currentTime}</div>
          </div>

          <div className="right-icons">
            <Search size={20} className="icon" />
            <Sun size={20} className="icon" />
          </div>
        </div>
      </div>
    </>
  );
};

export default SvgTray;
