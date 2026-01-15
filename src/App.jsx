import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth"; // <--- IMPORTANTE

import Navbar from './components/Navbar.jsx';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import Login from './pages/Login'; // <--- Importamos Login
import './App.css'; 
import Checkout from './pages/Checkout';

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null); // Estado para saber si hay usuario logueado
  const [loadingUser, setLoadingUser] = useState(true); // Para esperar a que Firebase responda

  // --- EFECTO: Escuchar cambios en la autenticación ---
  useEffect(() => {
    const auth = getAuth();
    // Esta función se ejecuta sola cuando alguien entra o sale
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingUser(false);
    });
    return () => unsubscribe();
  }, []);

  // --- Funciones del Carrito (igual que antes) ---
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const decreaseQuantity = (productId) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Función para cerrar sesión (se la pasaremos al Navbar)
  const handleLogout = () => {
    const auth = getAuth();
    signOut(auth);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  if (loadingUser) return <div className="container">Cargando sistema...</div>;

  return (
    <Router>
      <div className="App">
        {/* Pasamos el usuario y la función logout al Navbar para que cambie los botones */}
        <Navbar cartCount={totalItems} user={user} handleLogout={handleLogout} />
        
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
          <Route 
            path="/cart" 
            element={
              <Cart 
                cart={cart} 
                addToCart={addToCart} 
                decreaseQuantity={decreaseQuantity}
                removeFromCart={removeFromCart} 
                clearCart={clearCart} 
              />
            } 
          />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/checkout" 
            element={<Checkout cart={cart} clearCart={clearCart} />} 
          />

          {/* RUTA PROTEGIDA: Si hay usuario -> Admin. Si no -> Login */}
          <Route 
            path="/admin" 
            element={ user ? <Admin /> : <Navigate to="/login" /> } 
          />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;