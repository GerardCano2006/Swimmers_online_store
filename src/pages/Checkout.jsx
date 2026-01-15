import React, { useState } from 'react';
import { collection, addDoc } from "firebase/firestore"; 
import { db } from '../firebaseConfig';
import { useNavigate } from 'react-router-dom';

// 1. Importaciones de Stripe
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

// 2. Cargamos Stripe con tu clave pública (desde el archivo .env)
// Asegúrate de haber puesto la clave en el archivo .env correctamente
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PK || "pk_test_TU_CLAVE_AQUI_SI_NO_USAS_ENV");

// --- COMPONENTE DEL FORMULARIO INTERNO ---
function CheckoutForm({ cart, total, clearCart }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: ''
  });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!stripe || !elements) return; // Stripe no ha cargado aún
    setProcessing(true);

    // 1. Validamos la tarjeta con Stripe (Creamos un Método de Pago)
    const cardElement = elements.getElement(CardElement);
    const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        name: formData.name,
        email: formData.email,
        address: {
            line1: formData.address,
            city: formData.city
        }
      },
    });

    if (stripeError) {
      setError(stripeError.message);
      setProcessing(false);
    } else {
      // 2. ¡Éxito! Stripe nos ha dado el OK (tenemos un paymentMethod.id)
      // Ahora guardamos el pedido en Firebase
      try {
        const order = {
          buyer: formData,
          items: cart.map(item => ({
            id: item.id,
            title: item.name,
            price: item.price,
            quantity: item.quantity
          })),
          total: total,
          date: new Date(),
          stripePaymentId: paymentMethod.id, // Guardamos la referencia del pago
          status: 'paid'
        };

        const docRef = await addDoc(collection(db, "orders"), order);
        
        clearCart();
        alert(`✅ Pago procesado con Stripe correctamente.\nID Pedido: ${docRef.id}`);
        navigate('/');

      } catch (err) {
        console.error("Error al guardar:", err);
        setError("Error al guardar el pedido en la base de datos");
      }
      setProcessing(false);
    }
  };

  // Estilos personalizados para la tarjeta de Stripe
  const cardStyle = {
    style: {
      base: {
        color: "#32325d",
        fontFamily: 'Arial, sans-serif',
        fontSmoothing: "antialiased",
        fontSize: "16px",
        "::placeholder": {
          color: "#aab7c4"
        }
      },
      invalid: {
        color: "#fa755a",
        iconColor: "#fa755a"
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
      <h3 style={{marginBottom: '15px', color: '#333'}}>📍 Datos de Envío</h3>
      <div style={{marginBottom: '15px'}}><input type="text" name="name" placeholder="Nombre completo" required style={inputStyle} onChange={handleChange} /></div>
      <div style={{marginBottom: '15px'}}><input type="email" name="email" placeholder="Correo electrónico" required style={inputStyle} onChange={handleChange} /></div>
      <div style={{marginBottom: '15px'}}><input type="text" name="address" placeholder="Dirección" required style={inputStyle} onChange={handleChange} /></div>
      <div style={{marginBottom: '30px'}}><input type="text" name="city" placeholder="Ciudad" required style={inputStyle} onChange={handleChange} /></div>

      <h3 style={{marginBottom: '15px', color: '#333'}}>💳 Pago Seguro con Stripe</h3>
      
      {/* AQUÍ VA EL COMPONENTE DE STRIPE REAL */}
      <div style={{padding: '15px', border: '1px solid #ced4da', borderRadius: '8px', marginBottom: '20px'}}>
        <CardElement options={cardStyle} />
      </div>

      {error && <div style={{color: 'red', marginBottom: '15px'}}>{error}</div>}

      <button type="submit" className="btn" disabled={!stripe || processing} style={{background: processing ? '#ccc' : '#6772e5'}}>
        {processing ? "Procesando..." : `Pagar $${total}`}
      </button>
      
      <p style={{marginTop: '15px', fontSize: '0.8rem', color: '#666'}}>
        Modo Test: Usa la tarjeta <strong>4242 4242 4242 4242</strong>
      </p>
    </form>
  );
}

// --- COMPONENTE PRINCIPAL (WRAPPER) ---
function Checkout({ cart, clearCart }) {
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);

  if (cart.length === 0) return <div className="container" style={{marginTop: '50px', textAlign:'center'}}>Carrito vacío</div>;

  return (
    <div className="container" style={{marginTop: '30px', maxWidth: '900px'}}>
      <h1 style={{marginBottom: '20px', color: '#00a8e8'}}>Finalizar Pedido</h1>
      <div style={{display: 'flex', gap: '40px', flexWrap: 'wrap'}}>
        
        {/* Lado Izquierdo: Formulario envuelto en Elements */}
        <div style={{flex: 2, minWidth: '300px'}}>
          <Elements stripe={stripePromise}>
            <CheckoutForm cart={cart} total={total} clearCart={clearCart} />
          </Elements>
        </div>

        {/* Lado Derecho: Resumen (Igual que antes) */}
        <div style={{flex: 1}}>
          <div style={{background: '#f8f9fa', padding: '20px', borderRadius: '12px'}}>
            <h3>Resumen</h3>
            <ul style={{listStyle: 'none', padding: 0, marginTop: '15px'}}>
              {cart.map(item => (
                 <li key={item.id} style={{display:'flex', justifyContent:'space-between', marginBottom:'10px'}}>
                   <span>{item.quantity}x {item.name}</span>
                   <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                 </li>
              ))}
            </ul>
            <hr/>
            <div style={{display:'flex', justifyContent:'space-between', fontSize:'1.2rem', fontWeight:'bold'}}>
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

const inputStyle = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ced4da', fontSize: '1rem' };

export default Checkout;