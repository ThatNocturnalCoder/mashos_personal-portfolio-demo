import React, { useState, useEffect, useRef } from 'react';
import './AppWindow.css';
import { X, Minus, Maximize } from 'lucide-react';

const AppWindow = ({
  appId,
  children,
  onClose,
  onMinimize,
  onMaximize,
  isMaximized,
}) => {
  const windowRef = useRef(null);
  const [position, setPosition] = useState({
    top: window.innerHeight / 4,
    left: window.innerWidth / 4,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        e.preventDefault();
        const newX = e.clientX - offset.x;
        const newY = e.clientY - offset.y;
        setPosition({ left: newX, top: newY });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, offset]);

  const handleMouseDown = (e) => {
    const rect = windowRef.current.getBoundingClientRect();
    setIsDragging(true);
    setOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };


  return (
    <div
      ref={windowRef}
      className={`app-window hud-glass draggable ${isMaximized ? 'maximized' : ''}`}
      onMouseDown={handleMouseDown}
      style={!isMaximized ? {
  position: 'fixed',
  cursor: 'move', // ✅ So user knows it's draggable
  zIndex: 1000,
} : {}}
    >
      {/* Window Content */}
      <div className="app-content">{children}</div>
    </div>
  );
};

export default AppWindow;
