import React from 'react';
import { caseStudyData } from '../data/mockData';
import { Link } from 'react-router-dom';

const CaseStudy = () => {


  return (
    <div className="min-h-screen bg-nexus-surface">
      {/* Project Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={caseStudyData.heroImage} 
            alt={caseStudyData.title} 
            className="w-full h-full object-cover grayscale opacity-80" 
          />
          <div className="absolute inset-0 bg-nexus-accent/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-nexus-surface to-transparent opacity-60"></div>
        </div>
        <div className="relative z-10 max-w-7xl px-8 text-center space-y-12">
          <span className="text-[10px] font-bold tracking-[0.5em] text-white uppercase block">Selected Case Study</span>
          <h1 className="text-6xl md:text-[9rem] px-4 font-black text-white font-display tracking-tight leading-none uppercase">
            {caseStudyData.title}
          </h1>
          <p className="text-xl md:text-3xl text-white/80 max-w-4xl mx-auto font-light leading-relaxed">
            {caseStudyData.overview}
          </p>
        </div>
      </section>

      {/* Project Details Grid */}
      <section className="max-w-7xl mx-auto px-8 py-32 grid grid-cols-1 md:grid-cols-4 gap-24 border-b border-nexus-surface-high bg-nexus-surface">
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-nexus-on-surface-variant/60 font-bold block">Client</span>
          <p className="text-2xl text-white font-bold uppercase tracking-tight">Vortex Enterprise</p>
        </div>
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-nexus-on-surface-variant/60 font-bold block">Services</span>
          <p className="text-2xl text-white font-bold uppercase tracking-tight">UI/UX + Engineering</p>
        </div>
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-nexus-on-surface-variant/60 font-bold block">Timeline</span>
          <p className="text-2xl text-white font-bold uppercase tracking-tight">4 Months</p>
        </div>
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-nexus-on-surface-variant/60 font-bold block">Year</span>
          <p className="text-2xl text-white font-bold uppercase tracking-tight">2024</p>
        </div>
      </section>

      {/* Scope Section */}
      <section className="max-w-7xl mx-auto px-8 py-48 bg-nexus-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          <div className="lg:col-span-12 space-y-16">
            <h2 className="text-5xl md:text-[7rem] font-black text-white font-display tracking-tighter uppercase leading-[0.9]">The Scope of <br/> Innovation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
              <p className="text-xl text-nexus-on-surface-variant leading-relaxed font-light">
                {caseStudyData.overview}
              </p>
              <p className="text-xl text-white leading-relaxed italic font-light">
                Our mission was to unify their data silos into a singular, high-performance dashboard that provides instant clarity. We focused on reducing cognitive load through intelligent information architecture and a sleek, technical aesthetic that matches the sophistication of their underlying AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results Metrics */}
      <section className="px-8 pb-48 bg-nexus-surface">
        <div className="max-w-7xl mx-auto border border-nexus-surface-high p-24 grid grid-cols-1 md:grid-cols-3 gap-24 text-center bg-nexus-surface-low shadow-2xl">
          {caseStudyData.metrics.map((metric) => (
            <div key={metric.label} className="space-y-4">
              <span className="text-8xl md:text-[9rem] font-black text-nexus-accent block tracking-tighter opacity-80">{metric.value}</span>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-nexus-on-surface-variant block">{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Next Project */}
      <section className="py-48 bg-nexus-surface-low border-t border-nexus-surface-high text-center">
        <div className="max-w-5xl mx-auto px-8 space-y-12">
          <span className="text-[10px] font-bold text-nexus-on-surface-variant uppercase tracking-[0.4em] mb-4 block">Up Next</span>
          <Link to="/work" className="group block space-y-8">
            <h2 className="text-6xl md:text-[8rem] font-black text-white font-display group-hover:opacity-60 transition-all uppercase tracking-tighter leading-none">Aether AI</h2>
            <span className="material-symbols-outlined text-nexus-accent text-6xl group-hover:translate-x-4 transition-transform">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CaseStudy;
