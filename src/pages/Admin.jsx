import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";

function Admin() {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' o 'products'
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', image: '', description: '', category: 'Bañadores' });

  // Cargar pedidos de Firebase
  useEffect(() => {
    const fetchOrders = async () => {
      const q = query(collection(db, "orders"), orderBy("date", "desc"));
      const querySnapshot = await getDocs(q);
      const ordersData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOrders(ordersData);
    };
    if (activeTab === 'orders') fetchOrders();
  }, [activeTab]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "products"), {
        ...newProduct,
        price: Number(newProduct.price)
      });
      alert("Producto añadido!");
      setNewProduct({ name: '', price: '', image: '', description: '', category: 'Bañadores' });
    } catch (error) { console.error(error); }
  };

  return (
    <div className="container" style={{marginTop: '30px'}}>
      <h1 style={{textAlign:'center', color: '#00a8e8'}}>Panel de Control 🛠️</h1>
      
      {/* Selector de pestañas */}
      <div style={{display:'flex', justifyContent:'center', gap:'20px', margin:'30px 0'}}>
        <button onClick={() => setActiveTab('orders')} className={`btn ${activeTab === 'orders' ? '' : 'btn-outline'}`} style={{width:'auto'}}>Ver Pedidos</button>
        <button onClick={() => setActiveTab('products')} className={`btn ${activeTab === 'products' ? '' : 'btn-outline'}`} style={{width:'auto'}}>Añadir Producto</button>
      </div>

      <hr />

      {/* VISTA DE PEDIDOS */}
      {activeTab === 'orders' && (
        <div>
          <h2>Últimas Ventas (Stripe)</h2>
          <div style={{marginTop: '20px'}}>
            {orders.length === 0 ? <p>No hay pedidos todavía.</p> : orders.map(order => (
              <div key={order.id} style={{background:'white', padding:'20px', borderRadius:'10px', marginBottom:'15px', boxShadow:'0 2px 4px rgba(0,0,0,0.1)'}}>
                <div style={{display:'flex', justifyContent:'space-between'}}>
                  <strong>ID: {order.id}</strong>
                  <span style={{color: '#28a745', fontWeight:'bold'}}>PAGADO (${order.total})</span>
                </div>
                <p style={{margin: '10px 0'}}>👤 <strong>Cliente:</strong> {order.buyer?.name} ({order.buyer?.email})</p>
                <p>📦 <strong>Productos:</strong> {order.items?.map(i => `${i.quantity}x ${i.title}`).join(', ')}</p>
                <small style={{color:'#999'}}>{order.date?.toDate().toLocaleString()}</small>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VISTA DE AÑADIR PRODUCTOS (La que ya tenías) */}
      {activeTab === 'products' && (
        <div style={{maxWidth:'500px', margin:'0 auto'}}>
          <h2>Nuevo Producto</h2>
          <form onSubmit={handleAddProduct} style={{display:'flex', flexDirection:'column', gap:'15px', marginTop:'20px'}}>
            <input type="text" placeholder="Nombre" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required style={inputStyle}/>
            <input type="number" placeholder="Precio" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required style={inputStyle}/>
            <input type="text" placeholder="URL Imagen" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} required style={inputStyle}/>
            <textarea placeholder="Descripción" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} required style={{...inputStyle, height:'100px'}}/>
            <button type="submit" className="btn">Guardar en Catálogo</button>
          </form>
        </div>
      )}
    </div>
  );
}

const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #ddd' };

export default Admin;