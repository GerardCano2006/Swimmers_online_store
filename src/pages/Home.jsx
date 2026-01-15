import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore'; 
import { db } from '../firebaseConfig'; 

function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 1. Añadimos el estado para el filtro
  const [filter, setFilter] = useState('Todos');
  const categories = ['Todos', 'Bañadores', 'Gafas', 'Gorros', 'Entrenamiento'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productsList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productsList);
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 2. Filtramos la lista de productos antes de mostrarla
  const filteredProducts = filter === 'Todos' 
    ? products 
    : products.filter(p => p.category === filter);

  if (loading) return <div className="container" style={{textAlign:'center', marginTop:'50px'}}>Cargando...</div>;

  return (
    <div className="container">
      <h1 style={{color: 'var(--primary)', marginBottom: '10px'}}>Nuestros Productos</h1>

      {/* 3. AÑADIMOS LA BARRA DE FILTROS (Estilo minimalista) */}
      <div style={{display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap'}}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`btn ${filter === cat ? '' : 'btn-outline'}`}
            style={{width: 'auto', padding: '5px 15px', fontSize: '0.85rem'}}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {/* 4. Usamos filteredProducts en lugar de products */}
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            
            <div className="product-info">
              {/* Etiqueta pequeña de categoría */}
              <small style={{color: '#00a8e8', fontWeight: 'bold', textTransform: 'uppercase'}}>{product.category}</small>
              
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              
              {/* MANTENEMOS TUS BOTONES ORIGINALES */}
              <Link to={`/product/${product.id}`} className="btn">
                Ver Detalles
              </Link>
              <button 
                className="btn btn-outline" 
                onClick={() => addToCart(product)}
              >
                Añadir al carrito
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && <p>No hay productos en esta categoría.</p>}
    </div>
  );
}

export default Home;