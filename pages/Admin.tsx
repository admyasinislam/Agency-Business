import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Product } from '../types';
import { LayoutDashboard, Package, Type, Save, Trash2, Plus, X, Edit, Lock, LogOut, ArrowLeft, CheckCircle } from 'lucide-react';

const Admin: React.FC = () => {
  const { products, siteContent, addProduct, updateProduct, deleteProduct, updateSiteContent } = useData();
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('pixelforge_admin_auth') === 'true');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'content'>('dashboard');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Product Form State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '', description: '', price: 0, category: 'Template', image: '', rating: 5, features: []
  });

  // Content Form State - Initialize with siteContent
  const [contentForm, setContentForm] = useState(siteContent);

  // Sync contentForm with siteContent if siteContent updates externally (and on initial load)
  // We only want to do this if we are not actively editing, but since this is a single user admin, 
  // syncing on mount or when context changes (e.g. after a save) is generally safe.
  useEffect(() => {
    setContentForm(siteContent);
  }, [siteContent]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      setIsAuthenticated(true);
      localStorage.setItem('pixelforge_admin_auth', 'true');
    } else {
      alert('Incorrect password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('pixelforge_admin_auth');
  };

  const handleSaveContent = () => {
    setSaveStatus('saving');
    try {
      updateSiteContent(contentForm);
      // Simulate a small delay for better UX
      setTimeout(() => {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2000);
      }, 500);
    } catch (e) {
      console.error(e);
      setSaveStatus('idle');
      alert("Failed to save content.");
    }
  };

  const openProductModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        id: Date.now().toString(),
        name: '', description: '', price: 0, category: 'Template', image: 'https://picsum.photos/800/600', rating: 5, features: []
      });
    }
    setIsProductModalOpen(true);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
    } else {
      addProduct(formData as Product);
    }
    setIsProductModalOpen(false);
  };

  const handleFeatureChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ ...formData, features: e.target.value.split('\n') });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
        <div className="bg-dark-card border border-gray-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center text-white">
              <Lock size={24} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white text-center mb-6">Admin Access</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-dark-muted mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-500"
                placeholder="Enter password..."
              />
            </div>
            <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 rounded-lg transition-colors">
              Login
            </button>
          </form>
          <div className="mt-4 text-center text-xs text-dark-muted">Default password: admin</div>
          
          <div className="mt-6 pt-6 border-t border-gray-800 text-center">
             <Link to="/" className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition-colors">
               <ArrowLeft size={14} /> Back to Website
             </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 bg-dark-card/50 flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs">PF</div>
            Admin Panel
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-brand-600 text-white' : 'text-dark-muted hover:text-white hover:bg-gray-800'}`}
          >
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'products' ? 'bg-brand-600 text-white' : 'text-dark-muted hover:text-white hover:bg-gray-800'}`}
          >
            <Package size={18} /> Products
          </button>
          <button 
            onClick={() => setActiveTab('content')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'content' ? 'bg-brand-600 text-white' : 'text-dark-muted hover:text-white hover:bg-gray-800'}`}
          >
            <Type size={18} /> Site Content
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:text-red-300 transition-colors text-sm">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <h2 className="text-3xl font-bold text-white">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-dark-card border border-gray-800 p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-brand-500/10 rounded-xl text-brand-400"><Package size={24} /></div>
                  <span className="text-xs font-semibold bg-green-500/10 text-green-400 px-2 py-1 rounded">Live</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{products.length}</div>
                <div className="text-sm text-dark-muted">Total Products</div>
              </div>
              
              <div className="bg-dark-card border border-gray-800 p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400"><Type size={24} /></div>
                  <span className="text-xs font-semibold bg-blue-500/10 text-blue-400 px-2 py-1 rounded">Active</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">Content</div>
                <div className="text-sm text-dark-muted">CMS Enabled</div>
              </div>

              <div className="bg-dark-card border border-gray-800 p-6 rounded-2xl">
                 <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400"><Lock size={24} /></div>
                </div>
                <div className="text-3xl font-bold text-white mb-1">Admin</div>
                <div className="text-sm text-dark-muted">Secure Session</div>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-white">Product Management</h2>
              <button 
                onClick={() => openProductModal()}
                className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold transition-colors"
              >
                <Plus size={16} /> Add Product
              </button>
            </div>

            <div className="bg-dark-card border border-gray-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-800/50 text-xs uppercase text-dark-muted font-semibold">
                  <tr>
                    <th className="p-4">Product Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-gray-800/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={p.image} className="w-10 h-10 rounded-md object-cover bg-gray-900" />
                          <span className="font-medium text-white">{p.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-sm text-gray-400">{p.category}</td>
                      <td className="p-4 text-sm font-medium text-white">${p.price}</td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => openProductModal(p)} className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"><Edit size={16} /></button>
                          <button onClick={() => deleteProduct(p.id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-white">Site Content</h2>
              <button 
                onClick={handleSaveContent}
                disabled={saveStatus !== 'idle'}
                className={`px-6 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold transition-all ${
                  saveStatus === 'saved' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-brand-600 hover:bg-brand-500 text-white'
                }`}
              >
                {saveStatus === 'saving' && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                {saveStatus === 'saved' && <CheckCircle size={18} />}
                {saveStatus === 'idle' && <Save size={18} />}
                {saveStatus === 'saved' ? 'Saved!' : 'Save Changes'}
              </button>
            </div>

            <div className="bg-dark-card border border-gray-800 rounded-2xl p-6 space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-gray-800 pb-4">Hero Section</h3>
              <div className="grid gap-6">
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-2">Main Title</label>
                  <input 
                    type="text" 
                    value={contentForm.heroTitle}
                    onChange={(e) => setContentForm({...contentForm, heroTitle: e.target.value})}
                    className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-2">Subtitle</label>
                  <textarea 
                    rows={3}
                    value={contentForm.heroSubtitle}
                    onChange={(e) => setContentForm({...contentForm, heroSubtitle: e.target.value})}
                    className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-2">Button Text</label>
                  <input 
                    type="text" 
                    value={contentForm.heroButtonText}
                    onChange={(e) => setContentForm({...contentForm, heroButtonText: e.target.value})}
                    className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <h3 className="text-xl font-bold text-white border-b border-gray-800 pb-4 pt-4">About Section</h3>
              <div className="grid gap-6">
                 <div>
                  <label className="block text-sm font-medium text-dark-muted mb-2">Mission Title</label>
                  <input 
                    type="text" 
                    value={contentForm.aboutMissionTitle}
                    onChange={(e) => setContentForm({...contentForm, aboutMissionTitle: e.target.value})}
                    className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-2">Mission Text</label>
                  <textarea 
                    rows={4}
                    value={contentForm.aboutMissionText}
                    onChange={(e) => setContentForm({...contentForm, aboutMissionText: e.target.value})}
                    className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-dark-card border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center bg-gray-800/50">
              <h3 className="text-xl font-bold text-white">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setIsProductModalOpen(false)}><X className="text-gray-400 hover:text-white" /></button>
            </div>
            <form onSubmit={handleProductSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-bold text-dark-muted mb-1">Name</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-dark-bg border border-gray-600 rounded p-2 text-white text-sm" />
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold text-dark-muted mb-1">Price</label>
                  <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} className="w-full bg-dark-bg border border-gray-600 rounded p-2 text-white text-sm" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-xs uppercase font-bold text-dark-muted mb-1">Category</label>
                   <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as any})} className="w-full bg-dark-bg border border-gray-600 rounded p-2 text-white text-sm">
                     <option>UI Kit</option><option>Template</option><option>Icon Set</option><option>Course</option><option>Software</option>
                   </select>
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold text-dark-muted mb-1">Rating</label>
                  <input type="number" step="0.1" max="5" value={formData.rating} onChange={e => setFormData({...formData, rating: parseFloat(e.target.value)})} className="w-full bg-dark-bg border border-gray-600 rounded p-2 text-white text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-dark-muted mb-1">Image URL</label>
                <input required type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-dark-bg border border-gray-600 rounded p-2 text-white text-sm" />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-dark-muted mb-1">Description</label>
                <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-dark-bg border border-gray-600 rounded p-2 text-white text-sm" />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-dark-muted mb-1">Features (One per line)</label>
                <textarea rows={4} value={formData.features?.join('\n')} onChange={handleFeatureChange} className="w-full bg-dark-bg border border-gray-600 rounded p-2 text-white text-sm" />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsProductModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 text-gray-300">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-bold">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
