import React from 'react';

interface HeaderProps {
  currentLanguage: "html" | "css" | "javascript";
  onLanguageChange: (lang: "html" | "css" | "javascript") => void;
}

const Header: React.FC<HeaderProps> = ({ currentLanguage, onLanguageChange }) => {
  const languages: { id: "html" | "css" | "javascript"; label: string }[] = [
    { id: 'html', label: 'HTML' },
    { id: 'css', label: 'CSS' },
    { id: 'javascript', label: 'JS' },
  ];

  return (
    <div className="bg-[#041421] h-10 px-4 w-full flex items-center gap-2">
      {languages.map((lang) => (
        <button
          key={lang.id}
          onClick={() => onLanguageChange(lang.id)}
          className={`px-4 py-1 rounded-md text-sm font-medium transition-colors duration-200
            ${
              currentLanguage === lang.id
                ? 'bg-cyan-600 text-white'
                : 'bg-transparent text-cyan-300 hover:bg-[#092d3b]'
            }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default Header;
