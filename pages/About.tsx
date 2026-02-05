import React from 'react';
import { Code, Users, Globe, Cpu } from 'lucide-react';
import { useData } from '../context/DataContext';

const About: React.FC = () => {
  const { siteContent } = useData();

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Intro */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Crafting the Digital Future</h1>
        <p className="text-xl text-dark-muted leading-relaxed">
          PixelForge is a collective of designers, developers, and AI enthusiasts passionate about building high-quality digital assets that empower creators worldwide.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-y border-gray-800 py-12">
        {[
          { label: "Assets Sold", value: "50k+" },
          { label: "Happy Customers", value: "12k+" },
          { label: "Countries Served", value: "85" },
          { label: "Avg Rating", value: "4.9/5" }
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
            <div className="text-sm text-brand-400 font-medium uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <img 
            src="https://picsum.photos/800/600?random=about" 
            alt="Office" 
            className="rounded-2xl shadow-2xl shadow-brand-900/20" 
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-white">{siteContent.aboutMissionTitle}</h2>
          <p className="text-dark-muted leading-relaxed">
            {siteContent.aboutMissionText}
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="p-2 bg-brand-500/10 text-brand-400 rounded-lg"><Code size={20} /></div>
              <div>
                <h4 className="font-bold text-white">Clean Code</h4>
                <p className="text-sm text-dark-muted">Every template is written with modern standards and best practices.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="p-2 bg-brand-500/10 text-brand-400 rounded-lg"><Users size={20} /></div>
              <div>
                <h4 className="font-bold text-white">Community Driven</h4>
                <p className="text-sm text-dark-muted">We listen to our users and update our products based on real feedback.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="p-2 bg-brand-500/10 text-brand-400 rounded-lg"><Cpu size={20} /></div>
              <div>
                <h4 className="font-bold text-white">AI Integrated</h4>
                <p className="text-sm text-dark-muted">We leverage the latest AI tech to build smarter tools for you.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Team */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-12">Meet the Makers</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Alex Rivera", role: "Founder & Lead Designer", img: "https://picsum.photos/200/200?random=t1" },
            { name: "Jessica Wu", role: "Head of Engineering", img: "https://picsum.photos/200/200?random=t2" },
            { name: "Davide Ricci", role: "Product Manager", img: "https://picsum.photos/200/200?random=t3" },
          ].map((member, i) => (
            <div key={i} className="bg-dark-card border border-gray-800 p-6 rounded-2xl hover:border-brand-500/30 transition-all group">
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 ring-2 ring-gray-700 group-hover:ring-brand-500 transition-all">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-white">{member.name}</h3>
              <p className="text-brand-400 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
