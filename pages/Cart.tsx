import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, CreditCard, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate API call
    setTimeout(() => {
      setIsCheckingOut(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Payment Successful!</h2>
        <p className="text-dark-muted max-w-md mb-8">
          Thank you for your purchase. You will receive an email with your download links shortly.
        </p>
        <Link 
          to="/" 
          onClick={() => setIsSuccess(false)}
          className="px-8 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-medium transition-colors"
        >
          Return Home
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-dark-card rounded-full flex items-center justify-center mb-6 text-gray-600">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-dark-muted mb-8">Looks like you haven't added any digital assets yet.</p>
        <Link 
          to="/shop" 
          className="px-8 py-3 bg-white text-dark-bg hover:bg-gray-200 rounded-xl font-medium transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-dark-card border border-gray-800 p-4 rounded-xl flex items-center gap-4">
              <div className="w-20 h-20 bg-gray-900 rounded-lg overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-1">{item.name}</h3>
                <p className="text-sm text-dark-muted">{item.category}</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center bg-dark-bg rounded-lg border border-gray-700">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium w-6 text-center text-white">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
                  >
                    +
                  </button>
                </div>
                
                <div className="text-right w-20">
                  <div className="font-bold text-white">${(item.price * item.quantity).toFixed(2)}</div>
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-dark-card border border-gray-800 rounded-2xl p-6 sticky top-24">
            <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-dark-muted text-sm">
                <span>Subtotal ({cart.length} items)</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-dark-muted text-sm">
                <span>Taxes (Estimated)</span>
                <span>$0.00</span>
              </div>
              <div className="border-t border-gray-700 pt-3 flex justify-between text-lg font-bold text-white">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 mb-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isCheckingOut ? (
                <>Processing...</>
              ) : (
                <>
                  Checkout <ArrowRight size={18} />
                </>
              )}
            </button>
            
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <Lock size={12} />
              Secured by Stripe
            </div>
            
            <div className="mt-6 flex gap-2 justify-center opacity-50">
               <CreditCard size={24} />
               <div className="w-8 h-6 bg-gray-700 rounded" />
               <div className="w-8 h-6 bg-gray-700 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;