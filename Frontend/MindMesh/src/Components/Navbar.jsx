
import { useState } from "react";

const Navbar = ({ isDark, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
     { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Why MindMesh", href: "#why-mindmesh" },
    { name: "Pricing", href: "#pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#260D16] border-b border-[#E2A89C]/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center border border-[#E2A89C]/40 bg-[#881337]/30">
              <svg
                className="w-5 h-5 text-[#E2A89C]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="5" r="2" />
                <circle cx="5" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
                <circle cx="12" cy="19" r="2" />
                <line x1="12" y1="7" x2="12" y2="17" />
                <line x1="7" y1="12" x2="17" y2="12" />
                <line x1="6.4" y1="10.6" x2="10.6" y2="6.4" />
                <line x1="13.4" y1="6.4" x2="17.6" y2="10.6" />
                <line x1="6.4" y1="13.4" x2="10.6" y2="17.6" />
                <line x1="13.4" y1="17.6" x2="17.6" y2="13.4" />
              </svg>
            </div>

            <span className="text-xl font-bold tracking-tight text-[#FAF8F5]">
              MindMesh
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#FAF8F5]/80 hover:text-[#E2A89C] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-5">
            <span className="text-xs font-medium text-[#FAF8F5]/75 hidden xl:inline">
              Call: +1 (800) MIND-MESH
            </span>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full  hover:cursor-pointer border border-[#E2A89C]/40 text-[#E2A89C] hover:bg-[#E2A89C]/10 transition-all"
            >
              {isDark ? (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            <a
              href="#cta"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#E2A89C] text-[#120B0E] hover:bg-[#ecc0b6] transition-all"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full border border-[#E2A89C]/40 
              text-[#E2A89C] hover:cursor-pointer"
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-[#FAF8F5]"
              aria-label="Toggle Menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 pt-3 space-y-4 bg-[#260D16] border-t border-[#E2A89C]/20">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-[#FAF8F5]/90 hover:text-[#E2A89C]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#cta"
            onClick={() => setMenuOpen(false)}
            className="block text-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#E2A89C] text-[#120B0E]"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
