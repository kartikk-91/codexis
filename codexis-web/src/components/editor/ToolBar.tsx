'use client';

import {
  Code,
  Save,
  Play,
  UserPlus,
  ChevronDown,
  Check,
  Share2,
  ClipboardCheck,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useCodeEditor } from '@/hooks/useCodeEditor';
import api from '@/api/axios-instance';
import { useAuth } from '@/hooks/useAuth';

const palette = {
  bg: '#0d0d0d',
  primary: '#1E3A5F',
  secondary: '#2F506C',
  highlight: '#3D7EA6',
  warning: '#9A4D4D',
  border: '#2A2A2A',
};

const ToolBar = () => {
  const [fontSizeOpen, setFontSizeOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  type Collaborator = {
    id: string;
    firstName?: string;
    lastName?: string;
    name?: string;
  };
  
  type People = {
    creator: Collaborator;
    collaborators: Collaborator[];
  };
  
  const [people, setPeople] = useState<People | null>(null);
  const [, setInviteLink] = useState('');
  const [copied, setCopied] = useState(false);
  const { accessToken: token } = useAuth();
  const fontSizeRef = useRef<HTMLDivElement>(null);
  const inviteRef = useRef<HTMLDivElement>(null);

  const {
    fontSize,
    setFontSize,
    runCode,
    isRunning,
    projectName,
    projectId,
    currentLanguage,
    codeByLanguage,
  } = useCodeEditor();

  const fontSizes = [12, 14, 16, 18, 20, 22, 24, 26, 28, 30];

  const languageToExtension = {
    python: 'py',
    java: 'java',
    javascript: 'js',
    typescript: 'ts',
    c: 'c',
    cpp: 'cpp',
    csharp: 'cs',
    go: 'go',
    ruby: 'rb',
    rust: 'rs',
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (fontSizeRef.current && !fontSizeRef.current.contains(e.target as Node)) setFontSizeOpen(false);
      if (inviteRef.current && !inviteRef.current.contains(e.target as Node)) setInviteOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFontSizeChange = (size: number) => {
    setFontSize(size);
    setFontSizeOpen(false);
  };

  const handleDownload = () => {
    const extension = languageToExtension[currentLanguage] || 'txt';
    const code = codeByLanguage[currentLanguage];
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `main.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  const fetchCollaborators = async () => {
    try {
      const res = await api.get(`/projects/collaborators/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPeople(res.data);
    } catch (err) {
      console.error('Failed to fetch collaborators:', err);
    }
  };

  const generateInvite = async () => {
    try {
      const link = `http://localhost:3000/invite/${projectId}`;
      setInviteLink(link);
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to generate invite:', err);
    }
  };

  const handleInviteClick = async () => {
    setInviteOpen(!inviteOpen);
    if (!inviteOpen) await fetchCollaborators();
  };

  const renderUser = (user: Collaborator, isCreator = false) => {
    const name = user.firstName && user.lastName
      ? `${user.firstName} ${user.lastName}`.trim()
      : user.name || '';
    const initial = name.charAt(0).toUpperCase();
    const bgColor = `hsl(${(initial.charCodeAt(0) * 13) % 360}, 70%, 50%)`;

    return (
      <li key={user.id} className="flex items-center justify-between text-sm py-1 px-2 text-white/70 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold text-foreground" style={{ backgroundColor: bgColor }}>
            {initial}
          </div>
          <span>{name || 'Unknown'}</span>
          {isCreator && (
            <span className="ml-2 text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded-full">Creator</span>
          )}
        </div>
      </li>
    );
  };

  return (
    <div className="fixed top-0 left-0 right-0 h-16 z-50 px-2 sm:px-6 flex items-center justify-between 
      bg-[#081229]/70 backdrop-blur-xl border-b border-cyan-500/20 shadow-lg">
      <div className="flex items-center gap-2">
        <img src="/codexis.png" alt="codexis" className="h-full w-32 object-contain" />
        <div className="hidden md:block h-8 w-px bg-gradient-to-b from-cyan-400 to-cyan-600" />
        <div className="hidden md:block text-lg font-semibold bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent tracking-wide">
          {projectName.toUpperCase()}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div ref={fontSizeRef} className="relative">
          <button
            onClick={() => setFontSizeOpen(!fontSizeOpen)}
            className="glass-btn"
          >
            <Code size={16} /> <span className="hidden sm:inline">Font Size</span> <ChevronDown size={14} />
          </button>
          {fontSizeOpen && (
            <div className="absolute top-10 right-0 w-36 bg-[#0a162f]/90 border border-cyan-500/20 rounded-md shadow-lg backdrop-blur-md animate-fadeIn">
              {fontSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleFontSizeChange(size)}
                  className={`w-full px-4 py-2 text-left text-sm flex justify-between items-center text-white/80 hover:bg-white/10 ${
                    fontSize === size ? 'bg-cyan-500/20 text-cyan-300' : ''
                  }`}
                >
                  {size}px {fontSize === size && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>

        <button onClick={handleDownload} className="glass-btn">
          <Save size={16} /> <span className="hidden sm:inline">Save</span>
        </button>

        <button
          onClick={runCode}
          disabled={isRunning}
          className="glass-btn"
        >
          {isRunning ? (
            <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"/>
            </svg>
          ) : <Play size={16} />}
          <span className="hidden sm:inline">{isRunning ? 'Running...' : 'Run'}</span>
          
        </button>

        <div ref={inviteRef} className="relative">
          <button
            onClick={handleInviteClick}
           className="glass-btn"
          >
            <UserPlus size={16} /> <span className="hidden sm:inline">Invite</span>
          </button>
          {inviteOpen && (
            <div className="absolute right-0 top-12 w-72 bg-[#0a162f]/90 border border-pink-500/20 rounded-lg shadow-lg backdrop-blur-md p-3 animate-fadeIn">
              <h4 className="text-white/90 font-medium text-sm mb-2">Collaborators</h4>
              <ul className="max-h-40 overflow-y-auto mb-3">
                {people ? (
                  <>
                    {renderUser(people.creator, true)}
                    {people.collaborators.length > 0
                      ? people.collaborators.map((u) => people.creator.id !== u.id && renderUser(u))
                      : <li className="text-white/50 text-sm italic">No other collaborators</li>
                    }
                  </>
                ) : <li className="text-white/50 text-sm italic">Loading...</li>}
              </ul>
              <button
                onClick={generateInvite}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-white bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 rounded-md transition-all"
              >
                {copied ? <ClipboardCheck size={16} /> : <Share2 size={16} />}
                {copied ? 'Copied!' : 'Copy Invite Link'}
              </button>
            </div>
          )}
        </div>
      </div>
      <style>{`
        .glass-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          font-size: 0.85rem;
          border-radius: 999px;
          border: 1px solid ${palette.highlight};
          background: linear-gradient(
              rgba(255, 255, 255, 0.05),
              rgba(255, 255, 255, 0.02)
            ),
            ${palette.primary};
          backdrop-filter: blur(8px);
          color: white;
          transition: all 0.25s ease;
        }
        .glass-btn:hover {
          background: ${palette.highlight};
          box-shadow: 0 0 8px ${palette.highlight};
          transform: translateY(-1px);
        }
        .dropdown {
          position: absolute;
          top: 2.5rem;
          right: 0;
          background: rgba(47, 80, 108, 0.95);
          border: 1px solid ${palette.border};
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
          z-index: 50;
        }
        .dropdown-item {
          width: 100%;
          padding: 8px 12px;
          font-size: 0.85rem;
          color: #fff;
          display: flex;
          justify-content: space-between;
          transition: background 0.2s;
        }
        .dropdown-item:hover,
        .dropdown-item.active {
          background: ${palette.highlight};
        }
      `}</style>
    </div>
  );
};

export default ToolBar;
