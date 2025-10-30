import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import 'xterm/css/xterm.css';

const TerminalApp = () => {
  const terminalRef = useRef(null);
  const termInstance = useRef(null);

  useEffect(() => {
    if (!termInstance.current) {
      const term = new Terminal({
        cursorBlink: true,
        theme: {
          background: '#1e1e1e',
          foreground: '#00ff00',
        },
      });

      term.open(terminalRef.current);
      term.focus();

      let currentLine = '';
      const prompt = () => {
        term.write('\r\n$ ');
        currentLine = '';
      };

      prompt();

      term.onKey((e) => {
        const char = e.key;
        if (e.domEvent.key === 'Backspace') {
          if (currentLine.length > 0) {
            currentLine = currentLine.slice(0, -1);
            term.write('\b \b');
          }
        } else if (e.domEvent.key === 'Enter') {
          if (currentLine.trim() === 'clear') {
            term.clear();
          } else if (currentLine.trim() === 'help') {
            term.write('\r\nAvailable commands: help, clear, echo [text]');
          } else if (currentLine.startsWith('echo ')) {
            term.write('\r\n' + currentLine.slice(5));
          } else {
            term.write('\r\nUnknown command: ' + currentLine);
          }
          prompt();
        } else {
          currentLine += char;
          term.write(char);
        }
      });

      termInstance.current = term;
    }
  }, []);

  return <div ref={terminalRef} className="w-full h-full bg-[#1e1e1e]" />;
};

export default TerminalApp;
