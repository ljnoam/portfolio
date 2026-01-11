
"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Section } from "@/components/section";
import { Terminal as TerminalIcon, Maximize2, Minimize2, X, Sun, Moon, Monitor } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { format } from 'date-fns';

// --- Types ---

type FileType = 'file' | 'directory' | 'link';

interface FileSystemNode {
  name: string;
  type: FileType;
  content?: string; // For files
  children?: Record<string, FileSystemNode>; // For directories
  target?: string; // For links or specific actions (e.g., 'goto:projects')
}

interface CommandHistory {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: React.ReactNode;
}

// --- File System Structure ---

const fileSystem: Record<string, FileSystemNode> = {
  '~': {
    name: '~',
    type: 'directory',
    children: {
      'about.txt': { name: 'about.txt', type: 'file', content: "Ingénieur IA passionné par la Data, le Cloud et l'Innovation. \nActuellement chez Thales (GenAI) et étudiant à l'ECE Paris." },
      'projects': {
        name: 'projects',
        type: 'directory',
        children: {
          'traveloo.md': { name: 'traveloo.md', type: 'file', content: "Traveloo: AI Trip Planner\nStack: React, Python, API\nStatus: Production" },
          'crm.md': { name: 'crm.md', type: 'file', content: "Prospection CRM\nStack: React, TS, Tailwind\nStatus: Completed" },
          'readme.txt': { name: 'readme.txt', type: 'file', content: "Use 'open [project_name]' to view details in the GUI." },
        }
      },
      'contact.md': { name: 'contact.md', type: 'file', content: "Email: ljnoam@gmail.com\nLinkedIn: /in/noam-leclapart-jublot\nGitHub: @ljnoam" },
      'cv.pdf': { name: 'cv.pdf', type: 'link', target: '/cv.pdf' },
      'skills': {
         name: 'skills',
         type: 'directory', 
         children: {
             'languages.txt': { name: 'languages.txt', type: 'file', content: "Python, TypeScript, C++, Java, SQL"},
             'frameworks.txt': { name: 'frameworks.txt', type: 'file', content: "React, Next.js, TensorFlow, FastAPI"},
             'cloud.txt': { name: 'cloud.txt', type: 'file', content: "AWS (Certified), Docker, Git"}
         }
      },
      '.config': {
          name: '.config',
          type: 'directory',
          children: {
              'theme.conf': { name: 'theme.conf', type: 'file', content: "current_theme=hacker_green" }
          }
      }
    }
  }
};

// --- Utils ---

const resolvePath = (currentPath: string[], pathStr: string): string[] => {
  if (pathStr === '/') return [];
  if (pathStr === '~') return [];
  
  const parts = pathStr.split('/');
  const newPath = pathStr.startsWith('/') ? [] : [...currentPath];

  for (const part of parts) {
    if (part === '' || part === '.') continue;
    if (part === '..') {
      if (newPath.length > 0) newPath.pop();
    } else {
      newPath.push(part);
    }
  }
  return newPath;
};

const getNode = (path: string[]): FileSystemNode | null => {
  let current: FileSystemNode = fileSystem['~'];
  for (const part of path) {
    if (current.type !== 'directory' || !current.children || !current.children[part]) {
      return null;
    }
    current = current.children[part];
  }
  return current;
};

// --- Matrix Effect Component ---

const MatrixEffect = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let x = 0; x < columns; x++) drops[x] = 1;

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0F0';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
        clearInterval(interval);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-20" />;
};


export function TerminalSection() {
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [input, setInput] = useState('');
  const [currentPath, setCurrentPath] = useState<string[]>([]);
  const [theme, setTheme] = useState<'default' | 'matrix' | 'dracula' | 'ubuntu'>('default');
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize welcome message
  useEffect(() => {
    if (history.length === 0) {
      setHistory([
        { id: 'init-1', type: 'system', content: `Last login: ${format(new Date(), "EEE MMM dd HH:mm:ss")} on ttys000` },
        { id: 'init-2', type: 'system', content: 'Welcome to NoamOS v1.0.0' },
        { id: 'init-3', type: 'system', content: "Type 'help' for a list of available commands." },
      ]);
    }
  }, [history.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = async (cmdString: string) => {
    const trimmed = cmdString.trim();
    if (!trimmed) {
      setHistory(prev => [...prev, { id: Date.now().toString(), type: 'input', content: `ERROR: Empty command` }]); // Should recreate input line rather than error? 
      // Actually standard terminal just shows a new prompt. simulating simple input echo for structure.
      setHistory(prev => [...prev, { id: Date.now().toString(), type: 'input', content: generatePrompt() }]); 
      return;
    }

    // Add Input to history
    setHistory(prev => [...prev, { id: Date.now().toString(), type: 'input', content: <>{generatePrompt()} {trimmed}</> }]);

    const [cmd, ...args] = trimmed.split(' ');

    let output: React.ReactNode = null;
    let type: 'output' | 'error' | 'system' = 'output';

    switch (cmd.toLowerCase()) {
      case 'help':
        output = (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            <div><span className="text-yellow-400">ls</span> - List directory contents</div>
            <div><span className="text-yellow-400">cd [dir]</span> - Change directory</div>
            <div><span className="text-yellow-400">cat [file]</span> - Print file content</div>
            <div><span className="text-yellow-400">open [section]</span> - Scroll to website section</div>
            <div><span className="text-yellow-400">clear</span> - Clear output</div>
            <div><span className="text-yellow-400">whoami</span> - Display user info</div>
             <div><span className="text-yellow-400">fetch</span> - System information</div>
            <div><span className="text-yellow-400">theme [name]</span> - Switch theme (matrix, dracula, ubuntu)</div>
            <div><span className="text-yellow-400">matrix</span> - Toggle Matrix mode</div>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'ls':
        const node = getNode(currentPath);
        if (node && node.type === 'directory' && node.children) {
          output = (
            <div className="flex flex-wrap gap-4">
              {Object.entries(node.children).map(([key, child]) => (
                <span key={key} className={cn(child.type === 'directory' ? "text-blue-400 font-bold" : "text-green-400")}>
                  {key}{child.type === 'directory' ? '/' : ''}
                </span>
              ))}
            </div>
          );
        } else {
            output = "Error: Cannot list contents.";
            type = 'error';
        }
        break;

      case 'cd':
        const target = args[0];
        if (!target || target === '~') {
          setCurrentPath([]);
        } else {
          const newPath = resolvePath(currentPath, target);
          const verifyNode = getNode(newPath);
          if (verifyNode && verifyNode.type === 'directory') {
            setCurrentPath(newPath);
          } else {
            output = `cd: no such file or directory: ${target}`;
            type = 'error';
          }
        }
        break;

      case 'cat':
        const fileTarget = args[0];
        if (!fileTarget) {
            output = "usage: cat [file]";
            type = 'error';
        } else {
            const filePath = resolvePath(currentPath, fileTarget);
            const fileNode = getNode(filePath);
            if (fileNode && fileNode.type === 'file' && fileNode.content) {
                output = <div className="whitespace-pre-wrap">{fileNode.content}</div>;
            } else if (fileNode && fileNode.type === 'directory') {
                output = `cat: ${fileTarget}: Is a directory`;
                type = 'error';
            } else {
                output = `cat: ${fileTarget}: No such file or directory`;
                type = 'error';
            }
        }
        break;

      case 'whoami':
          output = "root user (Noam Leclapart-Jublot)";
          break;
      
      case 'open':
          const section = args[0];
          const validSections = ['about', 'projects', 'timeline', 'tools', 'contact'];
          if (validSections.includes(section)) {
              output = `Opening ${section} section...`;
              const el = document.getElementById(section);
              if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else {
              output = `Section not found. Try: ${validSections.join(', ')}`;
              type = 'error';
          }
          break;

      case 'theme':
          const newTheme = args[0] as any;
          if (['default', 'matrix', 'dracula', 'ubuntu'].includes(newTheme)) {
              setTheme(newTheme);
              output = `Theme switched to ${newTheme}`;
          } else {
              output = `Available themes: default, matrix, dracula, ubuntu`;
              type = 'error';
          }
          break;
      
      case 'matrix':
          setTheme(theme === 'matrix' ? 'default' : 'matrix');
          output = "Knock, knock, Neo.";
          break;
      
      case 'fetch':
          output = (
            <div className="flex gap-4 font-mono text-sm">
                <div className="hidden sm:block text-blue-500 font-bold select-none">
                    {`
       /\\
      /  \\
     / /\\ \\
    / /  \\ \\
   / /    \\ \\
  / /      \\ \\
 / /        \\ \\
/ /          \\ \\
\\/            \\/
                    `}
                </div>
                <div className="flex flex-col justify-center">
                    <div><span className="text-blue-400 font-bold">noam</span>@<span className="text-blue-400 font-bold">portfolio</span></div>
                    <div>-------------------</div>
                    <div><span className="text-yellow-400 font-bold">OS</span>: NoamOS v1.0 (Web)</div>
                    <div><span className="text-yellow-400 font-bold">Host</span>: Vercel / Next.js</div>
                    <div><span className="text-yellow-400 font-bold">Kernel</span>: React 19.0</div>
                    <div><span className="text-yellow-400 font-bold">Uptime</span>: Forever</div>
                    <div><span className="text-yellow-400 font-bold">Shell</span>: Zsh (Simulated)</div>
                    <div><span className="text-yellow-400 font-bold">Resolution</span>: {window.innerWidth}x{window.innerHeight}</div>
                    <div><span className="text-yellow-400 font-bold">Theme</span>: {theme}</div>
                    <div className="flex gap-1 mt-2">
                        <span className="w-4 h-4 bg-black"></span>
                        <span className="w-4 h-4 bg-red-500"></span>
                        <span className="w-4 h-4 bg-green-500"></span>
                        <span className="w-4 h-4 bg-yellow-500"></span>
                        <span className="w-4 h-4 bg-blue-500"></span>
                        <span className="w-4 h-4 bg-magenta-500"></span>
                        <span className="w-4 h-4 bg-cyan-500"></span>
                        <span className="w-4 h-4 bg-white"></span>
                    </div>
                </div>
            </div>
          );
          break;

      default:
        output = `command not found: ${cmd}`;
        type = 'error';
    }

    if (output) {
      setHistory(prev => [...prev, { id: Date.now().toString() + '-out', type, content: output }]);
    }
  };

  const generatePrompt = () => (
    <span className="mr-2">
      <span className="text-green-500 font-bold">noam@dev</span>
      <span className="text-foreground">:</span>
      <span className="text-blue-500 font-bold">
        {currentPath.length === 0 ? '~' : '~/' + currentPath.join('/')}
      </span>
      <span className="text-foreground">$</span>
    </span>
  );

  const getThemeClasses = () => {
      switch (theme) {
          case 'matrix':
              return 'bg-black text-[#00FF41] font-mono border-[#003B00] shadow-[0_0_20px_rgba(0,255,65,0.2)]';
          case 'dracula':
              return 'bg-[#282a36] text-[#f8f8f2] font-mono border-[#6272a4]';
          case 'ubuntu':
              return 'bg-[#300a24] text-white font-mono border-[#dd4814]';
          default:
              return 'bg-[#1e1e1e]/95 backdrop-blur-md text-gray-200 font-mono border-gray-800 shadow-2xl';
      }
  };

  return (
    <Section id="terminal" className="flex items-center justify-center min-h-[600px] overflow-hidden relative">
      <div className="absolute inset-0 z-0">
         {/* Background decoration if needed, but let's keep it focused */}
         {theme === 'matrix' && <MatrixEffect />}
      </div>

      <motion.div
         animate={{ 
             width: isMaximized ? '100%' : '100%',
             height: isMinimized ? '40px' : (isMaximized ? '90vh' : '600px'),
             maxWidth: isMaximized ? '100%' : '900px'
         }}
         transition={{ type: "spring", stiffness: 200, damping: 20 }}
         className={cn(
             "relative z-10 rounded-lg overflow-hidden flex flex-col transition-colors duration-500 border",
             getThemeClasses(),
             isMaximized ? "fixed inset-4 z-50 w-auto h-auto m-0" : ""
         )}
      >
        {/* Title Bar */}
        <div className={cn("flex items-center px-4 py-2 bg-white/5 border-b border-white/10 select-none", theme === 'ubuntu' ? 'justify-between flex-row-reverse' : 'justify-between')}>
           <div className="flex gap-2">
               <button onClick={() => setIsMinimized(true)} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors" />
               <button onClick={() => setIsMinimized(false)} className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors" />
               <button onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors" />
           </div>
           <div className="text-xs font-semibold opacity-70 flex items-center gap-2">
               <TerminalIcon size={12} />
               <span>noam@portfolio:~/{currentPath.join('/')}</span>
               {theme === 'matrix' && <span className="text-[10px] uppercase ml-2 text-green-500 animate-pulse">[SECURE CONNECTION]</span>}
           </div>
           <div className="w-14" /> {/* Spacer for balance */}
        </div>

        {/* Terminal Content */}
        {!isMinimized && (
           <div 
             className="flex-1 p-4 overflow-y-auto font-mono text-sm md:text-base leading-relaxed scrollbar-thin scrollbar-thumb-white/20 hover:scrollbar-thumb-white/30" 
             ref={scrollRef}
             onClick={() => inputRef.current?.focus()}
            >
             <AnimatePresence initial={false}>
               {history.map((line) => (
                 <motion.div
                   key={line.id}
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   className={cn(
                       "mb-1 break-words",
                       line.type === 'error' ? "text-red-400" : "",
                       line.type === 'system' ? "text-blue-400 opacity-80 mb-2" : ""
                   )}
                 >
                   {line.content}
                 </motion.div>
               ))}
             </AnimatePresence>
             
             {/* Input Line */}
             <div className="flex items-center mt-2 group">
               <div className="mr-2 whitespace-nowrap">{generatePrompt()}</div>
               <input
                 ref={inputRef}
                 type="text"
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={(e) => {
                   if (e.key === 'Enter') {
                     handleCommand(input);
                     setInput('');
                   }
                   if (e.key === 'Tab') {
                     e.preventDefault();
                     // Basic autocomplete mock
                     if (input.startsWith('cd ') || input.startsWith('cat ') || input.startsWith('open ')) {
                         // Implement if needed, for now just simple focus
                     }
                   }
                 }}
                 className="bg-transparent border-none outline-none flex-1 font-inherit text-inherit caret-current p-0 m-0"
                 autoFocus
                 autoComplete="off"
                 spellCheck="false"
               />
               <span className="animate-pulse bg-current w-2 h-4 ml-1 inline-block opacity-70" />
             </div>
           </div>
        )}
        
        {/* CRT Scanline Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none z-20 opacity-20" />
      </motion.div>
    </Section>
  );
}
