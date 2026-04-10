import React from 'react';
import { faqData } from '../data/mockData';

const Contact = () => {


  return (
    <div className="pt-24 min-h-screen bg-nexus-surface">
      {/* Hero Section */}
      <section className="px-8 lg:px-24 py-32 md:py-48 text-center md:text-left">
        <div className="max-w-5xl space-y-12">
          <h1 className="text-6xl md:text-[8rem] font-black font-display tracking-tight leading-[0.9] text-white uppercase">
            Let's Build the Future
          </h1>
          <p className="text-nexus-on-surface-variant text-xl md:text-2xl max-w-xl leading-relaxed font-light">
            Ready to scale your vision into a digital masterpiece? Reach out for a strategic partnership.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 lg:px-24 grid grid-cols-1 lg:grid-cols-12 gap-24 pb-48">
        {/* Contact Form */}
        <section className="lg:col-span-12">
          <div className="bg-nexus-surface-highest border border-nexus-surface-high p-12 md:p-24 relative overflow-hidden shadow-2xl">
            <form className="space-y-12 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-[0.4em] text-nexus-on-surface/60 ml-1">Name</label>
                  <input 
                    type="text" 
                    placeholder="FULL NAME"
                    className="w-full bg-transparent border-0 border-b border-nexus-surface-high focus:ring-0 focus:border-nexus-accent transition-all px-0 py-6 text-white text-xl placeholder:text-nexus-on-surface-variant/40 font-light"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-[0.4em] text-nexus-on-surface/60 ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="EMAIL ADDRESS"
                    className="w-full bg-transparent border-0 border-b border-nexus-surface-high focus:ring-0 focus:border-nexus-accent transition-all px-0 py-6 text-white text-xl placeholder:text-nexus-on-surface-variant/40 font-light"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-[0.4em] text-nexus-on-surface/60 ml-1">Project Type</label>
                <select className="w-full bg-transparent border-0 border-b border-nexus-surface-high focus:ring-0 focus:border-nexus-accent transition-all px-0 py-6 text-white text-xl appearance-none font-light uppercase tracking-widest">
                  <option className="bg-nexus-surface">UI/UX Design</option>
                  <option className="bg-nexus-surface">Web Development</option>
                  <option className="bg-nexus-surface">AI Automation</option>
                  <option className="bg-nexus-surface">Full Product Build</option>
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-[0.4em] text-nexus-on-surface/60 ml-1">Message</label>
                <textarea 
                  rows={4}
                  placeholder="TELL US ABOUT YOUR VISION..."
                  className="w-full bg-transparent border-0 border-b border-nexus-surface-high focus:ring-0 focus:border-nexus-accent transition-all px-0 py-6 text-white text-xl placeholder:text-nexus-on-surface-variant/40 font-light"
                ></textarea>
              </div>
              <button className="nexus-button-primary w-full py-8 text-sm font-black uppercase tracking-[0.4em] shadow-2xl">
                Initiate Project
              </button>
            </form>
          </div>
        </section>

        {/* Sidebar Info - Now full width below */}
        <section className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-white border border-white p-10 flex flex-col justify-between group cursor-pointer hover:bg-nexus-accent hover:border-nexus-accent transition-all shadow-xl">
            <h3 className="text-[10px] font-bold text-black/60 uppercase tracking-[0.4em] mb-4 group-hover:text-white/80 transition-colors">Inquiries</h3>
            <p className="text-2xl font-bold text-black group-hover:text-white transition-colors">hello@nexusdigital.io</p>
          </div>
          <div className="bg-white border border-white p-10 flex flex-col justify-between group shadow-xl">
            <h3 className="text-[10px] font-bold text-black/60 uppercase tracking-[0.4em] mb-4">Location</h3>
            <p className="text-2xl font-bold text-black uppercase tracking-tight">San Francisco, CA</p>
          </div>
          <div className="bg-white border border-white p-10 flex flex-col justify-between group cursor-pointer hover:bg-nexus-accent hover:border-nexus-accent transition-all shadow-xl">
            <h3 className="text-[10px] font-bold text-black/60 uppercase tracking-[0.4em] mb-4 group-hover:text-white/80 transition-colors">Strategy</h3>
            <p className="text-2xl font-bold text-black underline decoration-black/10 group-hover:text-white group-hover:decoration-white/20 transition-all">Discovery Call</p>
          </div>
        </section>
      </div>

      {/* Stylized Map View */}
      <section className="h-96 relative overflow-hidden border-y border-nexus-surface-high">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdEajGVFcnTAR07wlM9nVg7s9vR9DYtrTS-chqnJtNDzXmjXgKFkgNT1CEzKgppZ08q31thkza169QrM3Gm6cN02fUPVUWnUvzyCZVZ3Ti_nxF6uXdfCQa600Fk8r2FMEgeGfbcd1L_ox_nyWL-DiyD_ktyAl0PrLBWSnH1YHMpyERHfUzJaSilRUHLXO_wBAUYlM-pZ_pgI4hUd8FMivKD28CFSQ48uCZ80e6TSvyo9RZA6EmC5oBmsHIn28exHQZfcwYRCpxBQ" 
          alt="Map" 
          className="w-full h-full object-cover grayscale opacity-40 contrast-75" 
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-nexus-accent text-white px-12 py-6 font-black uppercase tracking-[0.4em] text-[10px] shadow-lg shadow-nexus-accent/20">
            Nexus HQ | San Francisco
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
