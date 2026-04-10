import React from 'react';
import { services } from '../data/mockData';
import { Link } from 'react-router-dom';

const Services = () => {


  return (
    <div className="pt-24 min-h-screen bg-nexus-surface">
      {/* Hero Section */}
      <section className="relative px-8 py-32 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <span className="font-display uppercase tracking-[0.4em] text-nexus-on-surface-variant text-[10px] font-bold mb-8 block">Our Capabilities</span>
          <h1 className="font-display text-6xl md:text-[8rem] font-black tracking-tight text-white mb-12 leading-[1] uppercase">
            Services
          </h1>
          <p className="font-body text-xl md:text-2xl text-nexus-on-surface-variant leading-relaxed max-w-2xl mx-auto font-light">
            We provide the technical and creative backbone for the world’s most ambitious startups.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-8 pb-48 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {services.map(service => (
            <div key={service.id} className="bg-nexus-surface-highest p-10 md:p-16 flex flex-col items-start gap-12 border border-nexus-surface-high shadow-xl shadow-black/40 group hover:border-nexus-accent hover:bg-nexus-surface-low transition-all duration-300 min-h-[400px]">
              <div className="w-14 h-14 flex items-center justify-center border border-nexus-surface-high bg-nexus-surface-low group-hover:bg-nexus-accent group-hover:text-white transition-all duration-300 shadow-inner">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>{service.icon}</span>
              </div>
              <div className="space-y-6">
                <h3 className="font-display text-3xl font-bold text-white uppercase tracking-tight">{service.title}</h3>
                <p className="font-body text-nexus-on-surface-variant leading-relaxed text-lg font-light">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nexus Process */}
      <section className="bg-nexus-surface-low py-48 border-y border-nexus-surface-high">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-32">
            <span className="font-display uppercase tracking-[0.4em] text-nexus-on-surface-variant text-[10px] font-bold mb-8 block">The Methodology</span>
            <h2 className="font-display text-5xl md:text-[6rem] font-black tracking-tight text-white uppercase leading-[1]">Process</h2>
          </div>
          <div className="space-y-16 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-nexus-outline -translate-x-1/2"></div>
            {[
              { id: '01', title: 'Discovery', desc: 'Deep dive into your business goals, user needs, and market gaps to form a rock-solid strategic foundation.' },
              { id: '02', title: 'Design', desc: 'Translating strategy into world-class visual narratives and prototypes. We prioritize structural integrity.' },
              { id: '03', title: 'Build', desc: 'Engineering high-performance products with clean, maintainable code. Scalable architecture as standard.' },
              { id: '04', title: 'Optimize', desc: 'Continuous refinement and scaling based on real-world data and performance metrics.' }
            ].map((step, idx) => (
              <div key={step.id} className={`relative flex flex-col md:flex-row items-center gap-12 group ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="z-10 w-20 h-20 bg-nexus-accent text-white flex items-center justify-center flex-shrink-0 text-3xl font-black font-display shadow-lg shadow-nexus-accent/20">
                  {step.id}
                </div>
                <div className="bg-nexus-surface-highest border border-nexus-surface-high p-10 shadow-2xl w-full md:w-1/2 group-hover:border-nexus-accent/30 transition-all duration-300">
                  <h4 className="font-display text-2xl font-bold mb-4 text-white uppercase tracking-tight">{step.title}</h4>
                  <p className="font-body text-nexus-on-surface-variant leading-relaxed font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-48 px-8 max-w-5xl mx-auto">
        <div className="relative border border-nexus-surface-high p-16 md:p-32 overflow-hidden text-center bg-nexus-surface-low">
          <div className="relative z-10 space-y-12">
            <h2 className="text-5xl md:text-[6rem] font-black font-display tracking-tighter text-white uppercase leading-[1]">Ready to scale?</h2>
            <p className="text-xl md:text-2xl text-nexus-on-surface-variant max-w-2xl mx-auto leading-relaxed font-light">
              Partner with Nexus Digital and build the future of your industry with the world's leading engineers and designers.
            </p>
            <Link to="/contact" className="nexus-button-primary px-16 py-6 text-sm inline-block font-black uppercase tracking-[0.3em] shadow-lg shadow-nexus-accent/20">
              Initiate Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
