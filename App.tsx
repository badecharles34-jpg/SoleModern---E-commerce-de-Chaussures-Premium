
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Heart, Search, Trash2, Plus, Minus, ArrowRight, Star, ChevronRight, Settings, LayoutDashboard, Briefcase, PlusCircle } from 'lucide-react';
import { INITIAL_PRODUCTS } from './constants';
import { Product, CartItem, Category } from './types';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import AdminDashboard from './pages/AdminDashboard';

// Components
const Navbar = ({ cartCount, toggleCart }: { cartCount: number, toggleCart: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Boutique', path: '/shop' },
    { name: 'Homme', path: '/shop?cat=Homme' },
    { name: 'Femme', path: '/shop?cat=Femme' },
    { name: 'Enfant', path: '/shop?cat=Enfant' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-black tracking-tighter text-slate-900">SOLE<span className="text-blue-600">MODERN</span></Link>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors hover:text-blue-600 ${location.pathname === link.path ? 'text-blue-600' : 'text-slate-600'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-5">
            <button className="text-slate-600 hover:text-blue-600 transition-colors">
              <Search size={20} />
            </button>
            <Link to="/admin" className="text-slate-600 hover:text-blue-600 transition-colors">
              <Settings size={20} />
            </Link>
            <button 
              onClick={toggleCart}
              className="relative text-slate-600 hover:text-blue-600 transition-colors"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="md:hidden text-slate-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="block text-lg font-bold text-slate-800"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

const CartDrawer = ({ isOpen, onClose, cart, updateQuantity, removeFromCart }: any) => {
  const total = cart.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-xl font-black">VOTRE PANIER</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
              <ShoppingCart size={64} strokeWidth={1} />
              <p className="font-medium">Votre panier est vide</p>
              <Link to="/shop" onClick={onClose} className="text-blue-600 font-bold underline underline-offset-4">Commencer vos achats</Link>
            </div>
          ) : (
            cart.map((item: CartItem) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex space-x-4">
                <div className="w-24 h-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h3 className="font-bold text-slate-900">{item.name}</h3>
                    <button onClick={() => removeFromCart(item.id, item.selectedSize)} className="text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{item.brand} • Taille {item.selectedSize}</p>
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center border border-slate-200 rounded-full px-2 py-1">
                      <button onClick={() => updateQuantity(item.id, item.selectedSize, -1)} className="p-1 hover:text-blue-600"><Minus size={14} /></button>
                      <span className="px-3 text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.selectedSize, 1)} className="p-1 hover:text-blue-600"><Plus size={14} /></button>
                    </div>
                    <span className="font-black text-slate-900">{item.price.toFixed(2)} €</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-100 bg-slate-50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-slate-500 font-medium">Sous-total</span>
              <span className="text-2xl font-black">{total.toFixed(2)} €</span>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-200 flex items-center justify-center space-x-2">
              <span>Payer maintenant</span>
              <ArrowRight size={18} />
            </button>
            <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-bold">Livraison offerte dès 100€ d'achat</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync with localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('solemodern_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    
    const savedProducts = localStorage.getItem('solemodern_products');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
  }, []);

  // Sync to localStorage on change
  useEffect(() => {
    localStorage.setItem('solemodern_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('solemodern_products', JSON.stringify(products));
  }, [products]);

  const addToCart = (product: Product, size: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.selectedSize === size 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, selectedSize: size, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string, size: number) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const updateQuantity = (id: string, size: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // Admin Actions
  const addProduct = (p: Product) => setProducts([p, ...products]);
  const updateProduct = (p: Product) => setProducts(products.map(prod => prod.id === p.id ? p : prod));
  const deleteProduct = (id: string) => setProducts(products.filter(p => p.id !== id));

  return (
    <HashRouter>
      <div className="min-h-screen bg-white">
        <Navbar cartCount={cart.reduce((a, b) => a + b.quantity, 0)} toggleCart={() => setIsCartOpen(true)} />
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
        />
        
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Home products={products} />} />
            <Route path="/shop" element={<Shop products={products} />} />
            <Route path="/product/:id" element={<ProductDetail products={products} addToCart={addToCart} />} />
            <Route path="/admin" element={
              <AdminDashboard 
                products={products} 
                onAdd={addProduct} 
                onUpdate={updateProduct} 
                onDelete={deleteProduct} 
              />
            } />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-white pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="space-y-6">
                <h3 className="text-2xl font-black tracking-tighter">SOLE<span className="text-blue-500">MODERN</span></h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Votre destination premium pour les chaussures les plus tendances du moment. Alliez confort, style et performance.
                </p>
                <div className="flex space-x-4">
                  {/* Social Icons Placeholder */}
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer"><div className="w-4 h-4 bg-white rounded-sm"></div></div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer"><div className="w-4 h-4 bg-white rounded-sm"></div></div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer"><div className="w-4 h-4 bg-white rounded-sm"></div></div>
                </div>
              </div>
              
              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Navigation</h4>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li><Link to="/" className="hover:text-white transition-colors">Accueil</Link></li>
                  <li><Link to="/shop" className="hover:text-white transition-colors">Boutique</Link></li>
                  <li><Link to="/shop?cat=Homme" className="hover:text-white transition-colors">Homme</Link></li>
                  <li><Link to="/shop?cat=Femme" className="hover:text-white transition-colors">Femme</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Support</h4>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li className="hover:text-white transition-colors cursor-pointer">Livraison</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Retours & Échanges</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Guide des tailles</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Newsletter</h4>
                <p className="text-slate-400 text-sm mb-4">Rejoignez-nous et profitez de -10% sur votre première commande.</p>
                <div className="flex">
                  <input type="email" placeholder="Votre email" className="bg-slate-800 border-none rounded-l-lg px-4 py-3 w-full focus:ring-1 focus:ring-blue-500" />
                  <button className="bg-blue-600 px-4 rounded-r-lg hover:bg-blue-700 transition-colors">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
              <p>© 2024 SOLEMODERN. Tous droits réservés. Design premium pour amateurs de sneakers.</p>
            </div>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}
