import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Home', 'About', 'Features', 'Contact'];
  const handleNavigate = (path: string) => {
    const route = path === 'Home' ? '/' : `/${path.toLowerCase()}`;
    navigate(route);
    setMenuOpen(false); 
  };

  return (
    <>
      {menuOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"></div>
      )}

      <nav
        className={`w-full pt-4 fixed top-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'backdrop-blur-md bg-black/40 border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="w-[85%] mx-auto h-16 flex items-center justify-between py-2 text-[16px] font-[400]">
          <div className="h-full w-fit flex items-center cursor-pointer" onClick={() => handleNavigate('Home')}>
            <img src="/codexis.png" alt="codexis" className="h-full w-32" />
          </div>

          <ul className="hidden md:flex gap-8 hover:text-[#cacaca] font-[500] transition-colors duration-200 text-[17px]">
            {menuItems.map((item) => (
              <li key={item}>
                <button
                  onClick={() => handleNavigate(item)}
                  className="transition-colors hover:text-white duration-200"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex gap-4">
            <button
              onClick={() => navigate('/login')}
              className="bg-transparent border-none cursor-pointer transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => navigate('/register')}
              className="relative overflow-hidden rounded-lg border border-[#535862] py-2 px-6 cursor-pointer transition-all duration-150 hover:scale-105 group bg-transparent text-white"
            >
              <span className="relative z-10">Sign Up</span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></span>
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl focus:outline-none relative z-50"
            >
              {menuOpen ? (
                <X size={36} />
              ) : (
                <img
                  src="/menu.svg"
                  alt="menu"
                  className="w-8 h-8 cursor-pointer"
                />
              )}
            </button>
          </div>
        </div>

        <div
          className={`md:hidden flex flex-col h-full items-center gap-4 bg-transparent shadow-md overflow-hidden transition-all duration-300 relative z-50 ${
            menuOpen ? 'max-h-full py-4' : 'max-h-0 py-0'
          }`}
        >
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNavigate(item)}
              className="hover:text-blue-500 transition-colors duration-200"
            >
              {item}
            </button>
          ))}
          <div className="flex items-center flex-col gap-2 w-[80%] mt-2">
            <button
              onClick={() => {
                navigate('/login');
                setMenuOpen(false);
              }}
              className="relative overflow-hidden rounded-lg border border-[#535862] py-2 px-6 cursor-pointer transition-all duration-150 hover:scale-105 group bg-transparent text-white w-fit"
            >
              <span className="relative z-10">Log In</span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></span>
            </button>
            <button
              onClick={() => {
                navigate('/register');
                setMenuOpen(false);
              }}
              className="relative overflow-hidden rounded-lg border border-[#535862] py-2 px-6 cursor-pointer transition-all duration-150 hover:scale-105 group bg-transparent text-white w-fit"
            >
              <span className="relative z-10">Sign Up</span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default LandingNavbar;
