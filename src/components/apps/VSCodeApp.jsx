import React, { useEffect, useRef } from 'react';
import * as monaco from 'monaco-editor';

const VSCodeApp = () => {
  const containerRef = useRef(null);
  const editorRef = useRef(null);

  useEffect(() => {
    if (!editorRef.current) {
      editorRef.current = monaco.editor.create(containerRef.current, {
        value: '// Simulated VSCode\nconsole.log("Hello, world!");',
        language: 'javascript',
        theme: 'vs-dark',
        fontSize: 14,
      });
    }
  }, []);

  return <div ref={containerRef} className="w-full h-full bg-[#1e1e1e]" />;
};

export default VSCodeApp;
