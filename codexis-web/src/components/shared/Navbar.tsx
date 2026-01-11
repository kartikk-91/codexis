import { useAuth } from '@/hooks/useAuth';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const handleProfileClick = () => {
    setDropdownOpen(false);
    navigate('/profile');
  };

  const handleLogoutClick = () => {
    setDropdownOpen(false);
    logout(); 
    navigate('/login');
  };

  return (
    <div
      className="fixed top-0 left-0 right-0 h-16 z-50 px-3 lg:px-6 py-3 flex items-center justify-between mr-3 lg:mr-0 lg:mx-4 "
    >
      <div className="text-2xl h-full font-semibold flex items-center gap-2 tracking-tight text-white">
        <img src="/codexis.png" alt="codexis" className="h-full w-32 object-contain" />
        <div className="h-[80%] w-[1px] bg-cyan-500 border-1 border-cyan-500 rounded-4xl" />
        <div className="text-lg font-semibold text-center bg-gradient-to-r from-white from-[17.81%] to-[#717171] to-[131.33%] bg-clip-text text-transparent leading-tight">
          Dashboard
        </div>
      </div>

      <div className="relative" ref={dropdownRef}>
        <div
          className="w-10 h-10 rounded-full overflow-hidden ring-2 cursor-pointer ring-cyan-800 hover:ring-cyan-600 transition"
          onClick={() => setDropdownOpen((open) => !open)}
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setDropdownOpen((open) => !open);
            }
          }}
        >
          <img
            src="/pfp.png"
            alt="User Avatar"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {dropdownOpen && (
          <div
            className="absolute right-0 mt-2 w-36 bg-[#121214] rounded-md shadow-lg border border-white/20 z-50"
            role="menu"
          >
            <button
              onClick={handleProfileClick}
              className="block w-full text-left rounded-md rounded-b-none cursor-pointer px-4 py-2 text-white hover:bg-cyan-600 transition"
              role="menuitem"
              type="button"
            >
              Profile
            </button>
            <button
              onClick={handleLogoutClick}
              className="block w-full text-left rounded-md rounded-t-none cursor-pointer px-4 py-2 text-white hover:bg-red-600 transition"
              role="menuitem"
              type="button"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
