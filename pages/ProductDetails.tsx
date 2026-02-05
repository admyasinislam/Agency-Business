import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, ShoppingCart, Star, Shield, PlayCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useCart } from '../context/CartContext';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const { products } = useData();
  const [activeTab, setActiveTab] = useState<'desc' | 'specs'>('desc');

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-white mb-4">Product Not Found</h2>
        <Link to="/shop" className="text-brand-400 hover:underline">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/shop" className="inline-flex items-center gap-2 text-dark-muted hover:text-white mb-8 transition-colors">
        <ArrowLeft size={18} />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image */}
        <div className="space-y-4">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 relative">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent pointer-events-none" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-video rounded-lg overflow-hidden border border-gray-800 bg-gray-900 opacity-60 hover:opacity-100 cursor-pointer transition-opacity">
                <img src={`https://picsum.photos/400/300?random=${product.id}${i}`} className="w-full h-full object-cover" alt="Thumbnail" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-brand-900/30 border border-brand-500/20 text-brand-300 text-xs font-semibold">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-yellow-500 text-sm font-bold">
              <Star size={14} fill="currentColor" />
              {product.rating} (124 reviews)
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">{product.name}</h1>
          <p className="text-xl font-medium text-brand-400 mb-8">${product.price.toFixed(2)} USD</p>

          <div className="flex gap-4 mb-10">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-white hover:bg-gray-100 text-dark-bg font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
            <button className="px-6 py-4 bg-dark-card border border-gray-700 text-white rounded-xl hover:bg-gray-800 transition-colors">
              <PlayCircle size={24} />
            </button>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex gap-8 border-b border-gray-800 mb-6">
              <button 
                onClick={() => setActiveTab('desc')}
                className={`pb-4 text-sm font-semibold transition-colors relative ${
                  activeTab === 'desc' ? 'text-white' : 'text-dark-muted hover:text-gray-300'
                }`}
              >
                Description
                {activeTab === 'desc' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-500"></span>}
              </button>
              <button 
                 onClick={() => setActiveTab('specs')}
                 className={`pb-4 text-sm font-semibold transition-colors relative ${
                  activeTab === 'specs' ? 'text-white' : 'text-dark-muted hover:text-gray-300'
                }`}
              >
                Features & Specs
                {activeTab === 'specs' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-500"></span>}
              </button>
            </div>

            <div className="min-h-[200px]">
              {activeTab === 'desc' ? (
                <div className="space-y-4 text-dark-muted leading-relaxed">
                  <p>{product.description}</p>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      {feature}
                    </li>
                  ))}
                  <li className="flex items-center gap-3 text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    Instant Download
                  </li>
                </ul>
              )}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 flex items-center gap-3 text-sm text-dark-muted">
            <Shield size={16} />
            <span>100% Secure Checkout & 30-Day Money Back Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
