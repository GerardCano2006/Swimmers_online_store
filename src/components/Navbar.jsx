import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cartCount, user, handleLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">AquaStore</Link>
      
      <div className="nav-links">
        <Link to="/">Inicio</Link>
        
        {/* Lógica condicional del menú */}
        {user ? (
          <>
            <Link to="/admin" style={{color: '#00a8e8'}}>Admin Panel</Link>
            <button 
              onClick={handleLogout} 
              style={{
                background: 'transparent', 
                border: '1px solid #e74c3c', 
                color: '#e74c3c', 
                marginLeft: '20px', 
                padding: '5px 10px', 
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Salir
            </button>
          </>
        ) : (
          <Link to="/login">Soy Admin</Link>
        )}

        <Link to="/cart">
          🛒 Carrito 
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;