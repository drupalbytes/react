import { useState, useEffect } from 'react';
import { BsList, BsX, BsSun, BsMoon } from 'react-icons/bs';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') !== 'light';
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Auto-detect active section on scroll
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1));

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = (href) => {
    setActiveSection(href);
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-darkBg/80 backdrop-blur-md border-b border-white/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-6">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a
                href="#home"
                onClick={() => handleLinkClick('#home')}
                className="text-2xl font-bold tracking-tight text-white"
              >
                Smith<span className="text-primary">Ranjan</span>
                <span className="text-cyanAccent">.</span>
              </a>
            </div>

            {/* Desktop Menu — Balanced Gap */}
            <div className="hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-10 xl:gap-12">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setActiveSection(link.href)}
                    className={`relative text-sm lg:text-base font-medium transition-colors py-1 whitespace-nowrap after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-gradient-to-r after:from-primary after:to-cyanAccent after:transition-all after:duration-300 ${
                      isActive
                        ? 'text-white after:w-full'
                        : 'text-gray-300 hover:text-white after:w-0 hover:after:w-full'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            {/* Right Controls: Theme Toggle + Mobile Menu Button */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={() => setIsDark(!isDark)}
                aria-label="Toggle dark and light mode"
                className="p-2.5 rounded-full bg-cardBg border border-gray-700/70 text-gray-300 hover:text-white hover:border-primary transition-all duration-300"
              >
                {isDark ? (
                  <BsSun size={18} className="text-yellow-400" />
                ) : (
                  <BsMoon size={18} className="text-primary" />
                )}
              </button>

              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label="Toggle menu"
                  className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition"
                >
                  {isOpen ? <BsX size={28} /> : <BsList size={28} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile Slide-In Drawer (From Left Side) */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 max-w-[80vw] bg-cardBg border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-out md:hidden flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-20 px-6 border-b border-white/10">
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="text-2xl font-bold tracking-tight text-white"
          >
            Smith<span className="text-primary">Ranjan</span>
            <span className="text-cyanAccent">.</span>
          </a>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition"
          >
            <BsX size={26} />
          </button>
        </div>

        <div className="flex flex-col px-4 py-6 space-y-2 flex-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium border transition-all duration-200 ${
                  isActive
                    ? 'bg-primary/20 text-white border-primary/50 shadow-sm shadow-primary/20'
                    : 'text-gray-300 hover:text-white hover:bg-primary/10 border-transparent hover:border-primary/20'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-cyanAccent shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                )}
              </a>
            );
          })}
        </div>

        <div className="px-6 py-5 border-t border-white/10 flex items-center justify-between">
          <span className="text-sm text-gray-400">
            {isDark ? 'Dark Mode' : 'Light Mode'}
          </span>
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark and light mode"
            className="p-2.5 rounded-full bg-darkBg border border-gray-700 text-gray-300 hover:text-white hover:border-primary transition"
          >
            {isDark ? (
              <BsSun size={18} className="text-yellow-400" />
            ) : (
              <BsMoon size={18} className="text-primary" />
            )}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Navbar;