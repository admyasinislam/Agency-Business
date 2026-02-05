import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Box, ShieldCheck, Zap } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { useData } from '../context/DataContext';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const { products, siteContent } = useData();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32 md:pt-24 md:pb-40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-500/20 rounded-full blur-[120px] -z-10 opacity-50" />
        
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-900/30 border border-brand-500/30 text-brand-300 text-sm font-medium mb-6 animate-fade-in-up">
            <Sparkles size={14} />
            <span>Premium Digital Assets for Creators</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl mx-auto">
            {siteContent.heroTitle}
          </h1>
          
          <p className="text-lg text-dark-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            {siteContent.heroSubtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/shop" 
              className="w-full sm:w-auto px-8 py-3.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-semibold transition-all hover:scale-105 shadow-lg shadow-brand-900/50 flex items-center justify-center gap-2"
            >
              {siteContent.heroButtonText}
              <ArrowRight size={18} />
            </Link>
            <Link 
              to="/about" 
              className="w-full sm:w-auto px-8 py-3.5 bg-dark-card border border-gray-700 hover:bg-gray-800 text-white rounded-xl font-semibold transition-all flex items-center justify-center"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Box size={32} />, title: "Premium Quality", desc: "Hand-crafted assets meticulously checked for quality and performance." },
            { icon: <Zap size={32} />, title: "Instant Access", desc: "Get immediate access to your files after purchase. No waiting times." },
            { icon: <ShieldCheck size={32} />, title: "Secure Payment", desc: "Transactions are encrypted and secured by industry-leading processors." }
          ].map((feature, i) => (
            <div key={i} className="bg-dark-card border border-gray-800 p-8 rounded-2xl hover:border-brand-500/30 transition-colors">
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center text-brand-400 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-dark-muted">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Featured Assets</h2>
            <p className="text-dark-muted">Our most popular digital products this week.</p>
          </div>
          <Link to="/shop" className="text-brand-400 hover:text-brand-300 font-medium flex items-center gap-1">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-dark-card/50 py-20 border-y border-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-white mb-16">Trusted by 10,000+ Creators</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-dark-bg p-8 rounded-2xl border border-gray-800 relative">
                <div className="flex items-center gap-4 mb-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-900" />
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-brand-400 font-medium">{t.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{t.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-brand-900 to-indigo-900 rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to supercharge your workflow?</h2>
            <p className="text-indigo-100 mb-8 text-lg">Join thousands of developers and designers shipping faster with PixelForge.</p>
            <Link 
              to="/shop" 
              className="inline-block px-8 py-4 bg-white text-indigo-900 font-bold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
