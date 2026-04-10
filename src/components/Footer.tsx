import React from 'react';
import { Link } from 'react-router-dom';
import { navigation } from '../data/mockData';

const Footer = () => {
  return (
    <footer className="bg-nexus-surface-low border-t border-nexus-surface-high">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-20 px-12 py-32 max-w-7xl mx-auto">
        <div className="space-y-8">
          <Link to="/" className="text-2xl font-black text-white uppercase font-display tracking-tighter">
            Nexus Digital
          </Link>
          <p className="text-nexus-on-surface-variant text-sm leading-relaxed max-w-xs font-light">
            1245 Innovation Way, Suite 400<br/>
            San Francisco, CA 94103
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-nexus-on-surface-variant hover:text-nexus-accent transition-colors">
              <span className="material-symbols-outlined text-xl">share</span>
            </a>
            <a href="#" className="text-nexus-on-surface-variant hover:text-nexus-accent transition-colors">
              <span className="material-symbols-outlined text-xl">language</span>
            </a>
          </div>
        </div>

        <div className="space-y-8">
          <h6 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Solutions</h6>
          <ul className="space-y-5 text-nexus-on-surface-variant text-sm font-light">
            <li><Link to="/services" className="hover:text-nexus-accent transition-colors">UI/UX Design</Link></li>
            <li><Link to="/services" className="hover:text-nexus-accent transition-colors">AI Automation</Link></li>
            <li><Link to="/services" className="hover:text-nexus-accent transition-colors">Web Development</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h6 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Company</h6>
          <ul className="space-y-5 text-nexus-on-surface-variant text-sm font-light">
            <li><Link to="/projects" className="hover:text-nexus-accent transition-colors">Work</Link></li>
            <li><Link to="/about" className="hover:text-nexus-accent transition-colors">About</Link></li>
            <li><Link to="/contact" className="hover:text-nexus-accent transition-colors">Contact</Link></li>
            <li><span className="cursor-pointer hover:text-nexus-accent transition-colors">Privacy Policy</span></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h6 className="text-white font-bold text-xs uppercase tracking-[0.2em]">Social</h6>
          <ul className="space-y-5 text-nexus-on-surface-variant text-sm font-light">
            <li><a href="#" className="hover:text-nexus-accent transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-nexus-accent transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-nexus-accent transition-colors">Twitter</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-12 text-center">
        <p className="text-nexus-on-surface-variant text-xs tracking-[0.3em] font-bold uppercase">© 2024 NEXUS DIGITAL. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;
