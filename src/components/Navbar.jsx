import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket, Sparkles, ChevronRight } from 'lucide-react';
import logo from "./LOGO.png";

export default function Navbar({ onOpenJoinModal, onOpenPitchModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {name: 'Home', href: '#home'},
    { name: 'About', href: '#about' },
    { name: 'Team', href: '#team' },
    
    { name: 'Events', href: '#events' },
    { name: 'Gallery', href: '#Gallery' },
    
    { name: 'Contact Us', href: '#contact us' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 

      //${scrolled ? '...' : '...'}
      //condition ? value_if_true : value_if_false

      ${scrolled 
        ? 'bg-purple-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20 py-3' 
        : 'bg-transparent py-5'
    }`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          
          {/* Logo */}

         
          <a href="#" className="flex items-center gap-3 group">

            
           <img src={logo} alt="E-CELL GKV Logo" className="h-12 w-auto bg-blue-950" />
           
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  E-CELL <span className="text-[#D4AF37]">GKV</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-emerald-500/15 border border-[#D4AF37] text-[#D4AF37] rounded-full">
                  Haridwar
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
                GURUKUL KANGRI (DEEMED TO BE UNIERSITY)
              </p>
            </div>
          </a>
          

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-purple-300 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-purple-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {link.name}
              </a>
            ))}
          </div>
 

          
        </div>
      </div>

     
    </nav>
  );
}