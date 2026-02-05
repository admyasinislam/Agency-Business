import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Menu, X, Cpu, Github, Twitter, Linkedin, Lock } from 'lucide-react';
import AIChatModal from './AIChatModal';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const location = useLocation();

  // Hide header/footer on admin pages
  const isAdmin = location.pathname.startsWith('/admin');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
  ];

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-dark-text font-sans selection:bg-brand-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-lg bg-dark-bg/80 border-b border-dark-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold transform group-hover:rotate-12 transition-transform">
              PF
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-brand-300 transition-colors">PixelForge</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-brand-400 ${
                  location.pathname === link.path ? 'text-brand-400' : 'text-dark-muted'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setIsAiOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/50 text-indigo-300 text-xs font-semibold hover:bg-indigo-500/20 transition-all"
            >
              <Cpu size={14} />
              AI Assistant
            </button>
            <Link to="/cart" className="relative p-2 text-dark-muted hover:text-white transition-colors">
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-dark-muted"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-dark-bg border-b border-dark-card px-4 py-4 flex flex-col gap-4 shadow-xl">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className="block text-base font-medium text-dark-text py-2 border-b border-dark-card/50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-4 mt-2">
              <button 
                onClick={() => { setIsAiOpen(true); setIsMobileMenuOpen(false); }}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold"
              >
                <Cpu size={16} />
                Ask AI Assistant
              </button>
              <Link 
                to="/cart"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-brand-600 text-white text-sm font-semibold"
              >
                <ShoppingCart size={16} />
                Cart ({itemCount})
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark-card border-t border-gray-800 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                 <div className="w-6 h-6 rounded bg-brand-500 flex items-center justify-center text-white text-xs font-bold">
                  PF
                </div>
                <span className="text-lg font-bold text-white">PixelForge</span>
              </div>
              <p className="text-dark-muted text-sm leading-relaxed">
                Empowering creators with premium digital assets. Built for the modern web.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-dark-muted">
                <li><Link to="/shop" className="hover:text-brand-400">All Products</Link></li>
                <li><Link to="/shop" className="hover:text-brand-400">UI Kits</Link></li>
                <li><Link to="/shop" className="hover:text-brand-400">Templates</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-dark-muted">
                <li><Link to="/about" className="hover:text-brand-400">About Us</Link></li>
                <li><Link to="/about" className="hover:text-brand-400">License</Link></li>
                <li><Link to="/about" className="hover:text-brand-400">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-dark-muted hover:text-white transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-dark-muted hover:text-white transition-colors"><Github size={20} /></a>
                <a href="#" className="text-dark-muted hover:text-white transition-colors"><Linkedin size={20} /></a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-dark-muted">© {new Date().getFullYear()} PixelForge. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-dark-muted items-center">
              <Link to="/admin" className="flex items-center gap-1 text-dark-muted hover:text-brand-400 transition-colors" title="Admin Login">
                <Lock size={14} />
                <span>Admin</span>
              </Link>
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Assistant Modal */}
      <AIChatModal isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
    </div>
  );
};

export default Layout;
