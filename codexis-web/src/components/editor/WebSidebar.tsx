import { useWebEditor } from '@/hooks/useWebEditor';

const languages = [
  { id: 'html', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'javascript', label: 'JS' },
];

const Header = () => {
  const { currentLanguage, setCurrentLanguage } = useWebEditor();

  return (
    <div className="bg-[#041421] h-10 px-4 w-full flex items-center gap-2">
      {languages.map((lang) => (
        <button
          key={lang.id}
          onClick={() => setCurrentLanguage(lang.id as any)}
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
