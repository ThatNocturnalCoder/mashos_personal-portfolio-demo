import React, { useState } from 'react';
import './StartMenu.css';
import { Chrome, Github, Linkedin, Terminal, FileText, Music, Camera, Trash2, Calculator, Folder, Newspaper } from 'lucide-react';


const allAppsList = [
  { icon: <Chrome size={20} />, label: 'Chrome', id: 'chrome' },
  { icon: <Github size={20} />, label: 'GitHub', link: 'https://github.com/ThatNocturnalCoder' },
  { icon: <Linkedin size={20} />, label: 'LinkedIn', link: 'https://www.linkedin.com/in/mansha-abidi-6b637131a/' },
  { icon: <Terminal size={20} />, label: 'Terminal', id: 'terminal' },
  { icon: <img src="../assets/spotify.png" alt="VS Code Icon" width="32" height="32" />, label: 'Spotify', id: 'spotify' },
  { icon: <img src="../assets/vscode4.png" alt="VS Code Icon" width="32" height="32" />, label: 'VSCode', id: 'vscode' },
  { icon: <Calculator size={20} />, label: 'Calculator' },
  { icon: <FileText size={20} />, label: 'About Mansha', id: 'about-mansha'},
  { icon: <FileText size={20} />, label: 'Contact Me' },
  { icon: <Folder size={20} />, label: 'Project Folder' },
  { icon: <Folder size={20} />, label: 'Current Project Folder' },
  { icon: <Newspaper size={20} />, label: 'News - Latest from Mansha' },
  { icon: <Trash2 size={20} />, label: 'Trash' },
];

const StartMenu = ({ onClose, onAppLaunch, recentApps }) => {
  const [activeTab, setActiveTab] = useState('recent');
  const [searchQuery, setSearchQuery] = useState('');

  const renderTabContent = () => {
    if (activeTab === 'recent') {
  return (
    <div className="recent-apps">
      <h3>Recently Opened</h3>
      {recentApps.length === 0 ? (
        <div className="empty">No recent apps yet</div>
      ) : (
        <div className="apps-grid recent-apps-grid">
          {recentApps.map((app, idx) => (
            <div
              key={idx}
              className="app-icon"
              onClick={() => onAppLaunch(app)}
            >
              {
                allAppsList.find(a => a.id === app || a.label === app)?.icon
              }
              <div className="label">
                {
                  allAppsList.find(a => a.id === app || a.label === app)?.label
                }
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

    const filteredApps = allAppsList.filter(app =>
      app.label.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="all-apps">
        <h3>All Apps</h3>
        <div className="apps-grid all-apps-grid">
          
  {allAppsList.filter(app =>
  app.label.toLowerCase().includes(searchQuery.toLowerCase())
).length === 0 && (
  <div className="no-results">No apps found.</div>
)}

{allAppsList
  .filter(app =>
    app.label.toLowerCase().includes(searchQuery.toLowerCase())
  )
  .map((app, idx) => (
    <div
      key={idx}
      className="app-icon"
      onClick={() => {
        if (app.id) onAppLaunch(app.id);
        else if (app.link) window.open(app.link, '_blank');
      }}
    >
      {app.icon}
      <div className="label">{app.label}</div>
    </div>
  ))}
</div>
      </div>
    );
  };

  return (
    <div className="start-menu-container">
      <div className="start-header">
        <input
  type="text"
  placeholder="Search apps..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="search-bar"
/>
      </div>

      <div className="start-body">
        <div className="sidebar-tabs">
          <button
            className={`tab-button ${activeTab === 'recent' ? 'active' : ''}`}
            onClick={() => setActiveTab('recent')}
          >
            🕑 Recent
          </button>
          <button
            className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            📂 All Apps
          </button>
          <div className={`tab-slider ${activeTab}`} />
        </div>

        <div className="tab-content">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default StartMenu;