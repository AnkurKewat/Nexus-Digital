import React, { useState } from 'react';
import { projects } from '../data/mockData';
import { Link } from 'react-router-dom';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Design', 'SaaS Products', 'AI Automation', 'Mobile Apps'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);


  return (
    <div className="pt-32 pb-48 px-8 lg:px-24 max-w-[1440px] mx-auto min-h-screen bg-nexus-surface">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-start justify-between gap-24 mb-48">
        <div className="w-full md:w-1/2">
          <h1 className="font-display text-6xl lg:text-[10rem] font-black tracking-tight leading-none text-white uppercase">
            Work
          </h1>
        </div>
        <div className="w-full md:w-1/3 pt-12">
          <p className="text-nexus-on-surface-variant text-xl lg:text-2xl leading-relaxed font-light">
            A curated collection of digital products that define the next generation of SaaS. We bridge the gap between complex engineering and intuitive human experience.
          </p>
        </div>
      </section>

      {/* Project Filters */}
      <section className="mb-24 flex flex-wrap gap-10 border-b border-nexus-outline pb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-0 py-2 font-display text-[10px] font-bold uppercase tracking-[0.4em] transition-all duration-300 border-b-2 ${
              filter === cat 
                ? 'border-nexus-accent text-nexus-accent' 
                : 'border-transparent text-nexus-on-surface-variant hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Project Gallery */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-48">
        {filteredProjects.map((project, idx) => (
          <Link
            key={project.id}
            to={project.id === 'vortex' ? '/case-study' : '#'}
            className={`group space-y-8 block ${
              idx % 2 !== 0 ? 'md:mt-48' : ''
            }`}
          >
            <div className={`w-full overflow-hidden border border-nexus-surface-high grayscale group-hover:grayscale-0 transition-all duration-1000 ${idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]'}`}>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]" 
              />
            </div>
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <span className="text-nexus-on-surface-variant font-bold text-[10px] uppercase tracking-[0.4em]">{project.category}</span>
                <h3 className="text-4xl font-display font-bold text-white uppercase tracking-tight">{project.title}</h3>
              </div>
              <span className="material-symbols-outlined text-nexus-accent text-2xl opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2">arrow_forward</span>
            </div>
          </Link>
        ))}
      </section>

      {/* Banner */}
      <section className="py-48 px-8 border-t border-nexus-surface-high text-center">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="font-display text-5xl lg:text-[7rem] font-black text-white uppercase tracking-tighter leading-none">
            Build with Nexus
          </h2>
          <Link to="/contact" className="nexus-button-primary px-16 py-6 text-sm font-black uppercase tracking-[0.3em] inline-block shadow-lg shadow-nexus-accent/20">
            Start a Project
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Projects;
