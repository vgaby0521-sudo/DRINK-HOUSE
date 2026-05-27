import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Accordion from './components/Accordion';
import Carousel from './components/Carousel';
import Products from './components/Products';
import CustomProducts from './components/CustomProducts';
import TeamSection from './components/TeamSection';
import TeamProfiles from './components/TeamProfiles';
import PQRForm from './components/PQRForm';
import LocationMap from './components/LocationMap';
import DataPolicy from './components/DataPolicy';
import Footer from './components/Footer';
import AccessibilityControls from './components/AccessibilityControls';
import ShoppingCart from './components/ShoppingCart';
import Checkout from './components/Checkout';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';

interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface CartItem extends Product {
  quantity: number;
}

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const handleAddToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleConfirmCheckout = () => {
    setCartItems([]);
    setIsCheckoutOpen(false);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLoginSuccess = (user: any) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div className="App">
      <AccessibilityControls />
      <Navbar
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />
      {currentUser ? (
        <Dashboard user={currentUser} />
      ) : (
        <>
          <Hero />
          <Accordion />
          <Carousel />
          <Products onAddToCart={handleAddToCart} />
          <CustomProducts />
          <TeamSection />
          <TeamProfiles />
          <PQRForm />
          <LocationMap />
          <DataPolicy />
        </>
      )}
      <Footer />
      <ShoppingCart
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
      {isCheckoutOpen && (
        <Checkout
          cartItems={cartItems}
          onClose={() => setIsCheckoutOpen(false)}
          onConfirm={handleConfirmCheckout}
        />
      )}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
