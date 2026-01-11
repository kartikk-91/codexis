import { useCodeEditor } from '@/hooks/useCodeEditor';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface MobileTabSwitcherProps {
  activeTab: "editor" | "terminal";
  setActiveTab: (tab: "editor" | "terminal") => void;
}

const languages = [
  { id: 'python', url: '/icons/python.svg', alt: 'Python' },
  { id: 'java', url: '/icons/java.svg', alt: 'Java' },
  { id: 'javascript', url: '/icons/js.svg', alt: 'JavaScript' },
  { id: 'typescript', url: '/icons/ts.svg', alt: 'TypeScript' },
  { id: 'c', url: '/icons/c.svg', alt: 'C' },
  { id: 'cpp', url: '/icons/cpp.svg', alt: 'C++' },
  { id: 'csharp', url: '/icons/csharp.svg', alt: 'C#' },
  { id: 'go', url: '/icons/go.svg', alt: 'Go' },
  { id: 'ruby', url: '/icons/ruby.svg', alt: 'Ruby' },
  { id: 'rust', url: '/icons/rust.svg', alt: 'Rust' },
];

export default function LanguageSidebar({ activeTab, setActiveTab }: MobileTabSwitcherProps) {
  const { currentLanguage, setCurrentLanguage } = useCodeEditor();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = languages.find((l) => l.id === currentLanguage);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <>

      <div className="hidden lg:flex w-16 h-full bg-[#081229] backdrop-blur-lg border-r border-[#1f1f1f] flex-col items-center py-4 gap-4">
        {languages.map((lang) => (
          <img
            key={lang.id}
            src={lang.url}
            alt={lang.alt}
            title={lang.alt}
            onClick={() => setCurrentLanguage(lang.id as any)}
            className={`w-6 h-6 cursor-pointer transition-transform hover:scale-110 ${
              currentLanguage === lang.id ? 'brightness-150 scale-110' : 'opacity-70'
            }`}
          />
        ))}
      </div>

    
      <div className="lg:hidden w-full bg-[#081229] backdrop-blur-lg flex justify-between items-center px-4 py-2 gap-2">
       
        <div className="relative flex-1" ref={ref}>
          <button
            onClick={() => setOpen(!open)}
            className="flex justify-between items-center w-full p-3 bg-[#0f1320] rounded-xl border border-[#1f1f1f] shadow-md focus:outline-none"
          >
            <div className="flex items-center gap-3">
              {selected && <img src={selected.url} alt={selected.alt} className="w-6 h-6" />}
              <span className="text-white font-medium">{selected?.alt}</span>
            </div>
            <ChevronDown
              className={`text-white transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
              size={20}
            />
          </button>

          <div
            className={`absolute top-full left-0 mt-2 bg-[#0f1320] border border-[#1f1f1f] rounded-xl shadow-xl overflow-y-auto transition-all duration-200 z-50 ${
              open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
            }`}
            style={{ width: '200px' }}
          >
            {languages.map((lang) => (
              <div
                key={lang.id}
                className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-cyan-500/30 transition-colors ${
                  currentLanguage === lang.id ? 'bg-cyan-500/30' : ''
                }`}
                onClick={() => {
                  setCurrentLanguage(lang.id as any);
                  setOpen(false);
                }}
              >
                <img src={lang.url} alt={lang.alt} className="w-6 h-6" />
                <span className="text-white font-medium">{lang.alt}</span>
              </div>
            ))}
          </div>
        </div>

  
        <div className="flex md:hidden bg-[#0e0e0e] rounded-xl shadow-md overflow-hidden">
          <button
            className={`px-4 py-2 transition-colors ${
              activeTab === 'editor'
                ? 'bg-cyan-500 text-black'
                : 'bg-[#0e0e0e] text-white/70 hover:bg-white/10'
            }`}
            onClick={() => setActiveTab('editor')}
          >
            Editor
          </button>
          <button
            className={`px-4 py-2 transition-colors ${
              activeTab === 'terminal'
                ? 'bg-cyan-500 text-black'
                : 'bg-[#0e0e0e] text-white/70 hover:bg-white/10'
            }`}
            onClick={() => setActiveTab('terminal')}
          >
            Terminal
          </button>
        </div>
      </div>
    </>
  );
}
