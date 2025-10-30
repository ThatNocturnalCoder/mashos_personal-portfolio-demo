import React, { useState, useEffect, useRef } from 'react';
import './MainLayout.css';
import AboutManshaOverlay from '../components/AboutManshaOverlay'; // make sure this path is correct
import AboutMansha from '../components/AboutMansha';
import FloatingRobot from '../components/FloatingRobot';
import ChatbotPanel from '../components/ChatbotPanel';
import SvgTray from '../components/SvgTray';
import StartMenu from '../components/StartMenu';
import AppWindow from '../components/AppWindow';
import VSCodeApp from "../components/apps/VSCodeApp";
import TerminalApp from "../components/apps/TerminalApp";
import { motion, AnimatePresence } from 'framer-motion';

import {
  Chrome,
  Github,
  Linkedin,
  Terminal,
  FileText,
  Music,
  Camera,
  Trash2,
  Calculator,
  Folder,
  Newspaper,
  X,
  Minus,
  Maximize
} from 'lucide-react';

const getAppIcon = (appId) => {
  switch (appId) {
    case 'chrome':
      return <Chrome size={20} />;
    case 'terminal':
      return <Terminal size={20} />;
    case 'spotify':
      return <img src="../assets/spotify.png" alt="VS Code Icon" width="32" height="32" />;
    case 'vscode':
      return <img src="../assets/vscode4.png" alt="VS Code Icon" width="32" height="32" />;
    // Add others if needed
    default:
      return <FileText size={20} />;
  }
};

const MainLayout = () => {
  const [showAboutMansha, setShowAboutMansha] = useState(false);
  const [recentApps, setRecentApps] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [openApps, setOpenApps] = useState([]);
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [robotClicked, setRobotClicked] = useState(false);
  const [showRobot, setShowRobot] = useState(false);
  const [showTray, setShowTray] = useState(false);
  const [date, setDate] = useState({ month: '', day: '', year: '' });
  const [time, setTime] = useState('');
  const canvasRef = useRef(null);

  const openApp = (appName) => {
  if (appName === 'about-mansha') {
    setShowAboutMansha(true); // trigger the special overlay
  }

  const existingApp = openApps.find(app => app.name === appName);
  if (!existingApp) {
    setOpenApps([...openApps, { name: appName, minimized: false, maximized: false }]);
  } else {
    // Reopen if minimized
    setOpenApps(openApps.map(app =>
      app.name === appName ? { ...app, minimized: false } : app
    ));
  }

  setRecentApps((prev) => {
    const filtered = prev.filter(app => app !== appName);
    return [appName, ...filtered].slice(0, 5); // max 5 recent apps
  });

  setShowStartMenu(false);
};
const closeApp = (appName) => {
  setOpenApps(openApps.filter(app => app.name !== appName));
};

const minimizeApp = (appName) => {
  setOpenApps(openApps.map(app =>
    app.name === appName ? { ...app, minimized: true } : app
  ));
};
const restoreApp = (appName) => {
  setOpenApps(openApps.map(app =>
    app.name === appName ? { ...app, minimized: false } : app
  ));
};
const maximizeApp = (appName) => {
  setOpenApps(openApps.map(app =>
    app.name === appName ? { ...app, maximized: !app.maximized } : app
  ));
};
const chromeApp = openApps.find(app => app.name === 'chrome');
const spotifyApp = openApps.find(app => app.name === 'spotify');
const vscodeApp = openApps.find(app => app.name === 'vscode');
const terminalApp = openApps.find(app => app.name === 'terminal');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { month: 'short' };
      const month = new Intl.DateTimeFormat('en-US', options).format(now).toUpperCase();
      const day = now.getDate();
      const year = now.getFullYear();
      const hour = now.getHours().toString().padStart(2, '0');
      const minute = now.getMinutes().toString().padStart(2, '0');
      setDate({ month, day, year });
      setTime(`${hour}:${minute}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let stars = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < 250; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.x += s.dx;
        s.y += s.dy;
        if (s.x < 0 || s.x > canvas.width) s.dx *= -1;
        if (s.y < 0 || s.y > canvas.height) s.dy *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff88';
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };

    animate();

  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden text-white font-sans bg-black">
      {/* ✨ Basic Star Background */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* 📅 Date Display Top Center 
      <div
        className="absolute top-10 left-1/2 transform -translate-x-1/2 text-center z-20 cursor-pointer hover-zone"
        onMouseEnter={() => setShowTray(true)}
        onMouseLeave={() => setShowTray(false)}
      >
        <AnimatePresence>
          {!showTray && (
            <motion.div
              key="date"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center"
            >
              <div className="text-xl font-bold tracking-wider">{date.month}</div>
              <div className="text-md">{date.day} {date.year}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div> */}
      {/* 🌊 Curvy Tray */}
      <SvgTray visible={showTray} currentTime={time} currentDate={date} />
      <div className="absolute top-0 left-0 z-[800] flex gap-4 p-4">
  {openApps.map((app) => (
  <div
    key={app.name}
    className="relative group cursor-pointer flex flex-col items-center"
    onClick={() => {
      if (app.minimized) restoreApp(app.name);
    }}
  >
    <div className="icon-glow z-10">{getAppIcon(app.name)}</div>

    <div className="absolute top-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 semicircle-controls">
      <button
        className="control-button"
        title="Minimize"
        onClick={(e) => {
          e.stopPropagation();
          minimizeApp(app.name);
        }}
      >
        <Minus size={14} />
      </button>
      <button
        className="control-button"
        title="Maximize"
        onClick={(e) => {
          e.stopPropagation();
          maximizeApp(app.name);
        }}
      >
        <Maximize size={14} />
      </button>
      <button
        className="control-button"
        title="Close"
        onClick={(e) => {
          e.stopPropagation();
          closeApp(app.name);
        }}
      >
        <X size={14} />
      </button>
    </div>
  </div>
))}
  {/* {openApps.map((appId) => (
    <div
      key={appId}
      onMouseEnter={() => {}
      className="relative group cursor-pointer flex flex-col items-center"
    >
      <div className="icon-glow z-10">{getAppIcon(appId)}</div>
      <div className="absolute top-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 semicircle-controls">
    <button
      className="control-button"
      title="Minimize"
      onClick={() => console.log(`Minimize ${appId}`)}
    >
      <Minus size={14} />
    </button>
    <button
      className="control-button"
      title="Maximize"
      onClick={() => console.log(`Maximize ${appId}`)}
    >
      <Maximize size={14} />
    </button>
    <button
      className="control-button"
      title="Close"
      onClick={() => setOpenApps(openApps.filter(id => id !== appId))}
    >
      <X size={14} />
    </button>
  </div>
    </div>
  ))} */}
</div>

      {/* 🔘 Central Tech Button */}
      <div
  className="absolute bottom-7 left-1/2 transform -translate-x-1/2 z-10"
  onMouseEnter={() => setShowRobot(true)}
  onMouseLeave={() => setShowRobot(false)}
>
  <div 
  className="group relative w-20 h-20 rounded-full border-2 border-cyan-400 flex items-center justify-center hover:shadow-xl transition-all duration-300 bg-black/20 backdrop-blur-md cursor-pointer"
  onClick={() => setShowStartMenu(prev => !prev)}
>
    <svg
      className="absolute w-32 h-32 animate-spin-slow text-cyan-500 opacity-50"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" />
    </svg>
    <div className="w-8 h-8 rounded-full bg-cyan-400 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-cyan-500/50"></div>
  </div>

  <FloatingRobot
  visible={showRobot}
  onClick={() => setRobotClicked(!robotClicked)}
/>

{robotClicked && <ChatbotPanel onClose={() => setRobotClicked(false)} />}

{showStartMenu && (
  <StartMenu
    onClose={() => setShowStartMenu(false)}
    onAppLaunch={openApp} // ← 👈 this is what connects the click to AppWindow!
    recentApps={recentApps}
  />
)}
   {showAboutMansha &&
  openApps.find(app => app.name === 'about-mansha' && !app.minimized) && (
    <AboutManshaOverlay onClose={() => setShowAboutMansha(false)} />
)}

  {openApps.find(app => app.name === 'chrome' && !app.minimized) && (
  <AppWindow
    appId="chrome"
    onClose={() => closeApp('chrome')}
    onMinimize={() => minimizeApp('chrome')}
    onMaximize={() => maximizeApp('chrome')}
    isMaximized={openApps.find(app => app.name === 'chrome')?.maximized}
  >
    <iframe
      src="/apps/google-clone.html"
      className="w-full h-full border-none rounded-md"
      title="Chrome"
    />
  </AppWindow>
)}

{openApps.find(app => app.name === 'spotify' && !app.minimized) && (
  <AppWindow
    appId="spotify"
    onClose={() => closeApp('spotify')}
    onMinimize={() => minimizeApp('spotify')}
    onMaximize={() => maximizeApp('spotify')}
    isMaximized={openApps.find(app => app.name === 'spotify')?.maximized}
  >
    <iframe
      src="https://open.spotify.com/embed/playlist/37i9dQZF1DX1i3hvzHpcQV?utm_source=generator"
      className="w-full h-full border-none"
      title="Spotify"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    />
  </AppWindow>
)}

{openApps.find(app => app.name === 'vscode' && !app.minimized) && (
  <AppWindow
    appId="vscode"
    onClose={() => closeApp('vscode')}
    onMinimize={() => minimizeApp('vscode')}
    onMaximize={() => maximizeApp('vscode')}
    isMaximized={openApps.find(app => app.name === 'vscode')?.maximized}
  >
    <VSCodeApp />
  </AppWindow>
)}

{openApps.find(app => app.name === 'terminal' && !app.minimized) && (
  <AppWindow
    appId="terminal"
    onClose={() => closeApp('terminal')}
    onMinimize={() => minimizeApp('terminal')}
    onMaximize={() => maximizeApp('terminal')}
    isMaximized={openApps.find(app => app.name === 'terminal')?.maximized}
  >
    <TerminalApp />
  </AppWindow>
)}
{openApps.map((app) =>
  app.name === 'About Mansha' ? (
    <AboutManshaOverlay key={app.name} />
  ) : null // Nothing else is handled for now
)}


    </div>
</div>
  );
};

export default MainLayout;