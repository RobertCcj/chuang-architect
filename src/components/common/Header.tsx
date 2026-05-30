import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ARCHITECT_PROFILE } from '../../constants/data';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onSectionChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '首頁', jpLabel: 'ホーム' },
    { id: 'philosophy', label: '設計理念', jpLabel: '理念' },
    { id: 'works', label: '建築作品', jpLabel: '作品' },
    { id: 'services', label: '服務流程', jpLabel: 'プロセス' },
    { id: 'contact', label: '聯絡事務所', jpLabel: 'コンタクト' },
  ];

  const handleNavClick = (sectionId: string) => {
    onSectionChange(sectionId);
    setIsOpen(false);
    // Smooth scroll to top of page when changing sections
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#faf8f5]/95 backdrop-blur-md border-b border-jp-border/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          {/* Simple Japanese Hanko Stamp-like symbol or minimalist icon */}
          <div className="w-10 h-10 border border-jp-gold flex items-center justify-center relative bg-white transition-colors duration-300 group-hover:bg-jp-cream">
            <span className="font-serif text-lg text-jp-dark font-semibold">莊</span>
            <div className="absolute bottom-[-2px] right-[-2px] w-1 h-1 bg-jp-gold" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-serif text-[17px] font-medium tracking-[0.15em] text-jp-dark leading-tight">
              {ARCHITECT_PROFILE.name}
            </h1>
            <span className="text-[9px] font-light tracking-[0.25em] text-jp-sand uppercase leading-none mt-1">
              {ARCHITECT_PROFILE.enName}
            </span>
          </div>
        </div>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="group relative flex flex-col items-start py-2 text-left bg-transparent border-none cursor-pointer outline-none focus:outline-none"
            >
              <div className="flex items-baseline gap-1.5">
                <span className={`text-[14px] font-medium tracking-wide transition-colors duration-300 ${
                  activeSection === item.id ? 'text-jp-gold' : 'text-jp-stone group-hover:text-jp-dark'
                }`}>
                  {item.label}
                </span>
                <span className="text-[9px] font-normal text-jp-sand/70 tracking-widest font-serif leading-none select-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  / {item.jpLabel}
                </span>
              </div>
              <span className={`absolute bottom-0 left-0 h-[1.5px] bg-jp-gold transition-all duration-350 ease-out ${
                activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-1/2'
              }`} />
            </button>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 text-jp-stone hover:text-jp-dark hover:bg-jp-cream border border-transparent hover:border-jp-border/30 rounded transition-all outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-[80px] left-0 w-full bg-[#faf8f5] border-b border-jp-border/70 animate-fade-in shadow-lg">
          <nav className="flex flex-col px-8 py-6 gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="flex items-center justify-between text-left py-2 border-b border-jp-border/30"
              >
                <div className="flex items-baseline gap-2">
                  <span className={`text-[15px] font-medium transition-colors ${
                    activeSection === item.id ? 'text-jp-gold font-semibold' : 'text-jp-stone'
                  }`}>
                    {item.label}
                  </span>
                  <span className="text-[10px] text-jp-sand font-serif">
                    {item.jpLabel}
                  </span>
                </div>
                <div className={`w-1.5 h-1.5 rounded-full bg-jp-gold transition-opacity duration-300 ${
                  activeSection === item.id ? 'opacity-100' : 'opacity-0'
                }`} />
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
