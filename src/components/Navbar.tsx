import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigation } from '../data/mockData';
import { clsx } from 'clsx';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-nexus-surface-low/80 backdrop-blur-nexus border-b border-nexus-surface-high shadow-lg">
      <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group min-w-0">
          <div className="flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-nexus-accent text-2xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>blur_on</span>
          </div>
          <span className="text-xl font-black tracking-tighter text-white uppercase font-display truncate">
            Nexus Digital
          </span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={clsx(
                "text-[10px] font-bold tracking-[0.2em] uppercase transition-colors hover:text-nexus-accent",
                location.pathname === item.href ? "text-nexus-accent" : "text-white/60"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link to="/contact" className="nexus-button-primary text-[10px] tracking-[0.1em] py-3 px-8 uppercase font-bold">
          Initiate Project
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
