'use client';

import { Code, Save, UserPlus, ChevronDown, Check, Share2, ClipboardCheck } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import api from '@/api/axios-instance';
import { useAuth } from '@/hooks/useAuth';
import { useWebEditor } from '@/hooks/useWebEditor';

const palette = {
  bg: '#0d0d0d',
  primary: '#1E3A5F',
  secondary: '#2F506C',
  highlight: '#3D7EA6',
  warning: '#9A4D4D',
  border: '#2A2A2A',
};

const WebToolBar = () => {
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
  const [copied, setCopied] = useState(false);

  const { accessToken: token } = useAuth();
  const fontSizeRef = useRef(null);
  const inviteRef = useRef(null);

  const { fontSize, setFontSize, projectName, projectId, codeByLanguage } =
    useWebEditor();

  const fontSizes = [12, 14, 16, 18, 20, 22, 24];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (fontSizeRef.current && !(fontSizeRef.current as any).contains(e.target))
        setFontSizeOpen(false);
      if (inviteRef.current && !(inviteRef.current as any).contains(e.target)) setInviteOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFontSizeChange = (size: number) => {
    setFontSize(size);
    setFontSizeOpen(false);
  };

  const handleDownload = async () => {
    const zip = new JSZip();

    const htmlCode = codeByLanguage.html || '';
    const cssCode = codeByLanguage.css || '';
    const jsCode = codeByLanguage.javascript || '';

    const linkedHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${projectName || 'Project'}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
${htmlCode}
<script src="script.js"></script>
</body>
</html>
    `.trim();

    zip.file('index.html', linkedHTML);
    zip.file('styles.css', cssCode);
    zip.file('script.js', jsCode);

    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, `${projectName || 'project'}.zip`);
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
    <div className="fixed top-0 left-0 right-0 h-14 z-50 px-4 md:px-6 flex items-center justify-between border-b bg-[#081229] backdrop-blur-lg">
      <div className="text-2xl h-full font-semibold flex items-center gap-2 tracking-tight text-white">
        <img src="/codexis.png" alt="codexis" className="h-full w-32 object-contain" />
        <div className="h-[50%] hidden sm:block w-[1px]  bg-cyan-500 border-1 border-cyan-500 rounded-4xl" />
        <div className="text-lg hidden sm:block font-semibold text-center bg-gradient-to-r from-white from-[17.81%] to-[#717171] to-[131.33%] bg-clip-text text-transparent leading-tight">
          {projectName.toUpperCase()}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative" ref={fontSizeRef}>
          <button onClick={() => setFontSizeOpen(!fontSizeOpen)} className="glass-btn">
            <Code size={16} /> <span className="hidden sm:inline">Font Size</span>{' '}
            <ChevronDown size={14} />
          </button>
          {fontSizeOpen && (
            <div className="dropdown">
              {fontSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleFontSizeChange(size)}
                  className={`dropdown-item ${fontSize === size ? 'active' : ''}`}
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

        <div ref={inviteRef} className="relative">
          <button onClick={handleInviteClick} className="glass-btn">
            <UserPlus size={16} /> <span className="hidden sm:inline">Invite</span>
          </button>
          {inviteOpen && (
            <div className="absolute right-0 top-12 w-72 bg-[#0a162f]/90 border border-pink-500/20 rounded-lg shadow-lg backdrop-blur-md p-3 animate-fadeIn">
              <h4 className="text-white/90 font-medium text-sm mb-2">Collaborators</h4>
              <ul className="max-h-40 overflow-y-auto mb-3">
                {people ? (
                  <>
                    {renderUser(people.creator, true)}
                    {people.collaborators.length > 0 ? (
                      people.collaborators.map((u) => people.creator.id !== u.id && renderUser(u))
                    ) : (
                      <li className="text-white/50 text-sm italic">No other collaborators</li>
                    )}
                  </>
                ) : (
                  <li className="text-white/50 text-sm italic">Loading...</li>
                )}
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

export default WebToolBar;
