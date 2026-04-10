import React from 'react';
import { clientLogos, services, projects } from '../data/mockData';
import { Link } from 'react-router-dom';

const Home = () => {
  const featured = projects.find(p => p.featured);


  return (
    <div className="pt-20 bg-nexus-surface min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden pb-12">
        <div className="max-w-5xl mx-auto space-y-12 relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-none border border-nexus-outline text-nexus-on-surface-variant text-[10px] font-bold tracking-[0.3em] uppercase">
            Future-Ready Solutions
          </span>
          <h1 className="text-6xl md:text-[5.5rem] font-black font-display tracking-tight leading-[1] text-nexus-primary uppercase">
            Architecting the Future of Digital Products
          </h1>
          <p className="text-xl md:text-2xl text-nexus-on-surface-variant max-w-3xl mx-auto leading-relaxed font-light">
            We blend AI automation, high-end design, and expert development to scale your vision into a market-leading reality.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-6">
            <Link to="/contact" className="nexus-button-primary w-full md:w-auto px-12 py-5 text-[10px] tracking-[0.2em] uppercase font-black shadow-lg">
              Initiate Project
            </Link>
            <Link to="/projects" className="nexus-button-secondary w-full md:w-auto px-12 py-5 text-[10px] tracking-[0.2em] uppercase font-black">
              View Portfolio
            </Link>
          </div>
        </div>

        <div className="mt-16 w-full max-w-6xl mx-auto aspect-video relative rounded-none overflow-hidden border border-nexus-surface-high shadow-xl">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS0-0ZQV-TV-oyXololmK66ef3FYYj5ssNX6hf4DqoMjTZFw914YzpsT--BQCxPA4hmMlKWh5usDrpww0In_ZtqmgDbuTYrmfDqE5mwgiVUcz0Dhk9xi69A3pelAMm5rdv498e_WbfH-ZtIdwd8TdvcVmV6ZNi_UYyiiYADg17bJQ5eMGFxg-NqZ0EGyfgjVdII87YWmivtB1cmMWUxCJMuirgszxmGkq3CHd8TWslA6DWavcI9PlriLX9nHI8vpwv-CWz_96VKQ" 
            alt="Minimalist Architecture" 
            className="w-full h-full object-cover opacity-80 grayscale"
          />
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16 border-y border-nexus-outline bg-nexus-surface-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-center gap-16 md:gap-32 opacity-40 grayscale hover:opacity-100 transition-all duration-700 overflow-x-auto no-scrollbar">
          {clientLogos.map(logo => (
            <span key={logo} className="text-sm font-bold font-display whitespace-nowrap text-nexus-primary tracking-[0.2em] uppercase">{logo}</span>
          ))}
        </div>
      </section>

      {/* Services Grid Snippet */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-black font-display tracking-tight text-white mb-8 uppercase">Our Expertise</h2>
            <p className="text-nexus-on-surface-variant text-xl leading-relaxed">Specialized squads designed to handle complex digital challenges at any scale.</p>
          </div>
          <Link to="/services" className="text-nexus-primary text-[10px] font-bold uppercase tracking-[0.3em] hover:opacity-70 transition-opacity mb-4">View All Services →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-nexus-outline border border-nexus-outline">
          {services.slice(0, 3).map(service => (
            <div key={service.id} className="bg-nexus-surface p-12 group hover:bg-nexus-surface-low transition-all">
              <div className="w-12 h-12 flex items-center justify-center mb-10 border border-nexus-outline bg-nexus-surface-highest">
                <span className="material-symbols-outlined text-nexus-primary text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-6 uppercase tracking-widest">{service.title}</h3>
              <p className="text-nexus-on-surface-variant mb-10 leading-relaxed font-light text-sm">{service.description}</p>
              <Link to="/services" className="flex items-center gap-2 text-nexus-primary text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Project */}
      {featured && (
        <section className="py-32 bg-nexus-surface-low border-y border-nexus-outline">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-12">
                <div className="space-y-4">
                  <span className="text-nexus-on-surface-variant font-bold tracking-[0.4em] uppercase text-[10px]">Featured Work</span>
                  <h2 className="text-5xl md:text-[5rem] font-black font-display text-white leading-[1.1] uppercase tracking-tighter">{featured.title}</h2>
                </div>
                <p className="text-xl text-nexus-on-surface-variant leading-relaxed font-light">{featured.description}</p>
                <div className="flex gap-4">
                  {featured.tags.map(tag => (
                    <span key={tag} className="px-5 py-2 border border-nexus-outline text-[10px] text-nexus-primary uppercase font-bold tracking-[0.2em]">{tag}</span>
                  ))}
                </div>
                <Link to="/case-study" className="nexus-button-primary inline-block uppercase tracking-[0.3em] text-[10px] px-12 py-5 font-black">Explore Case Study</Link>
              </div>
              <div className="rounded-none overflow-hidden border border-nexus-outline grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl">
                <img src={featured.image} alt={featured.title} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="relative border border-nexus-surface-high p-16 md:p-32 overflow-hidden text-center bg-nexus-surface-highest">
          <div className="relative z-10 space-y-12">
            <h2 className="text-5xl md:text-[6rem] font-black font-display tracking-tighter text-white uppercase leading-[1]">Ready to scale?</h2>
            <p className="text-xl md:text-2xl text-nexus-on-surface-variant max-w-2xl mx-auto leading-relaxed font-light">Let’s build the future of your company together. Our calendar is open for strategic partnerships.</p>
            <Link to="/contact" className="nexus-button-primary px-16 py-6 text-sm inline-block font-black uppercase tracking-[0.3em] shadow-lg">
              Initiate Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
