import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // 1. Añadimos useNavigate

function Cart({ cart, addToCart, decreaseQuantity, removeFromCart, clearCart }) {
  const navigate = useNavigate(); // 2. Inicializamos la navegación

  // Calcular el precio total sumando (precio * cantidad) de cada producto
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);

  // Hemos eliminado handleCheckout porque ahora el proceso sigue en Checkout.jsx

  if (cart.length === 0) {
    return (
      <div className="container" style={{textAlign: 'center', padding: '50px'}}>
        <h2>Tu carrito está vacío 🛒</h2>
        <Link to="/" className="btn" style={{display:'inline-block', width:'auto', marginTop:'20px'}}>
          Volver a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 style={{margin: '20px 0'}}>Tu Carrito de Compra</h1>
      
      <div style={{background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflow: 'hidden'}}>
        {cart.map((item) => (
          <div key={item.id} className="cart-item" style={{
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '20px', 
            borderBottom: '1px solid #eee'
          }}>
            
            {/* Imagen y Nombre */}
            <div style={{display: 'flex', alignItems: 'center', gap: '20px', flex: 2}}>
              <img src={item.image} alt={item.name} style={{width: '60px', height: '60px', objectFit: 'contain'}} />
              <div>
                <h4 style={{margin: 0}}>{item.name}</h4>
                <small style={{color: '#666'}}>${item.price} / ud.</small>
              </div>
            </div>

            {/* Control de Cantidad */}
            <div style={{display: 'flex', alignItems: 'center', gap: '10px', flex: 1, justifyContent: 'center'}}>
              <button 
                onClick={() => decreaseQuantity(item.id)}
                style={{background: '#e9ecef', border: 'none', width: '30px', height: '30px', borderRadius: '5px', cursor: 'pointer', fontWeight:'bold'}}
              >-</button>
              
              <span style={{fontWeight: 'bold', minWidth: '20px', textAlign:'center'}}>{item.quantity}</span>
              
              <button 
                onClick={() => addToCart(item)}
                style={{background: '#e9ecef', border: 'none', width: '30px', height: '30px', borderRadius: '5px', cursor: 'pointer', fontWeight:'bold'}}
              >+</button>
            </div>

            {/* Subtotal y Eliminar */}
            <div style={{display: 'flex', alignItems: 'center', gap: '20px', flex: 1, justifyContent: 'flex-end'}}>
              <div style={{fontWeight: 'bold', color: '#00a8e8'}}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button 
                onClick={() => removeFromCart(item.id)}
                style={{background: 'transparent', border: 'none', color: '#e74c3c', cursor: 'pointer', fontSize: '1.2rem'}}
                title="Eliminar producto"
              >
                🗑️
              </button>
            </div>

          </div>
        ))}
      </div>

      <div className="cart-total">
        Total: ${total}
      </div>

      <div style={{textAlign: 'right', marginTop: '20px'}}>
        <button onClick={clearCart} className="btn btn-outline" style={{width: 'auto', marginRight: '10px'}}>
          Vaciar Carrito
        </button>
        {/* 3. CAMBIO: El botón ahora simplemente navega a /checkout */}
        <button onClick={() => navigate('/checkout')} className="btn" style={{width: 'auto'}}>
          Finalizar Compra
        </button>
      </div>
    </div>
  );
}

export default Cart;