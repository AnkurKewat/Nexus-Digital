import React from 'react';
import { teamMembers } from '../data/mockData';

const About = () => {


  return (
    <div className="pt-24 min-h-screen bg-nexus-surface">
      {/* Hero Section */}
      <section className="relative px-8 lg:px-24 py-32 md:py-48 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-8 lg:col-span-12 space-y-12 text-center max-w-5xl mx-auto">
            <span className="text-[10px] font-bold tracking-[0.4em] text-nexus-on-surface-variant uppercase block">Our Identity</span>
            <h1 className="font-display text-6xl md:text-[8rem] font-black tracking-tight text-white leading-[1] uppercase">
              The Nexus Story
            </h1>
            <p className="text-xl md:text-3xl text-nexus-on-surface-variant leading-relaxed max-w-3xl mx-auto font-light">
              We are a collective of designers, engineers, and AI specialists dedicated to building the next generation of digital products.
            </p>
          </div>
        </div>
      </section>

      {/* Workspace Visual */}
      <section className="px-8 lg:px-24 pb-48">
        <div className="max-w-7xl mx-auto">
          <div className="aspect-[21/9] rounded-none overflow-hidden border border-nexus-surface-high shadow-2xl">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_XVUQtu_AUwmL5P5W80kXcSlRlb0AhRegv07zO5GWvk_JdhCfYUK4eLBcQJ50D24rgCxzqO4_pziuiBgFTDE5Q7w16NJ-AA5ijK0X-CIP6DhcdTv-EpK2yR3OL71vG3LjGynXYAfl9asQGuuTQYGyoD1jJRdnlnVODmRLn5m8XWnetROHCluw7u8cLbMy1r-p6fLTZcepXQdUo_oXMLrEnaSU7jdhFsr6ITYA6ohUjDIVjBVetsSpFC1rdB6LE-OalVSXvN7gGA" 
              alt="Workspace" 
              className="w-full h-full object-cover transition-transform duration-1000 grayscale group-hover:grayscale-0"
            />
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="px-8 lg:px-24 py-48 bg-nexus-surface-low border-y border-nexus-surface-high">
        <div className="max-w-5xl mx-auto">
          <div className="text-left space-y-12">
            <h2 className="font-display text-5xl md:text-[5rem] font-black text-white leading-[1.1] uppercase tracking-tighter">
              Our mission is to bridge the gap between human intuition and technical precision.
            </h2>
            <p className="text-xl text-nexus-on-surface-variant max-w-2xl font-light leading-relaxed">
              We reject decorative flourishes in favor of structural integrity and functional beauty. Every pixel serves a purpose in the digital architectures we construct.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="px-8 lg:px-24 py-48">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-32">
            <h2 className="font-display text-5xl md:text-7xl font-black text-white uppercase">The Curators</h2>
            <span className="text-nexus-on-surface-variant font-bold text-[10px] uppercase tracking-[0.4em] hidden md:block">Est. MMXXIV</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {teamMembers.map(member => (
              <div key={member.name} className="group space-y-8">
                <div className="aspect-[3/4] border border-nexus-outline grayscale group-hover:grayscale-0 transition-all duration-1000 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                  />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold text-white mb-2 uppercase tracking-tight">{member.name}</h4>
                  <p className="text-nexus-accent text-[10px] font-bold uppercase tracking-[0.3em]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-8 lg:px-24 py-48 bg-nexus-surface-low border-t border-nexus-surface-high">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
            <div className="space-y-6">
              <div className="font-display text-8xl font-black text-nexus-accent mb-4 tracking-tighter opacity-80">50+</div>
              <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-nexus-on-surface-variant">Products Launched</div>
            </div>
            <div className="space-y-6">
              <div className="font-display text-8xl font-black text-nexus-accent mb-4 tracking-tighter opacity-80">12+</div>
              <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-nexus-on-surface-variant">Global Awards</div>
            </div>
            <div className="space-y-6">
              <div className="font-display text-8xl font-black text-nexus-accent mb-4 tracking-tighter opacity-80">$100M+</div>
              <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-nexus-on-surface-variant">Client Valuation</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
