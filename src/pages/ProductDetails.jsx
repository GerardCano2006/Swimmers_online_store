import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; // <--- Importamos Link
import { doc, getDoc } from "firebase/firestore"; 
import { db } from '../firebaseConfig';

function ProductDetails({ addToCart }) {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        }
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="container" style={{marginTop:'20px'}}>Cargando...</div>;
  if (!product) return <div className="container" style={{marginTop:'20px'}}>Producto no encontrado</div>;

  return (
    <div className="container">
      
      {/* --- BOTÓN VOLVER --- */}
      <Link to="/" className="btn btn-outline" style={{
        width: 'auto',             // Para que no ocupe todo el ancho
        display: 'inline-block',   // Para que se comporte como un botón pequeño
        marginBottom: '20px',      // Espacio antes de la ficha
        padding: '8px 20px'        // Un poco más pequeño que el de comprar
      }}>
        ← Volver a la tienda
      </Link>

      {/* --- FICHA DEL PRODUCTO --- */}
      <div className="detail-container">
        <img src={product.image} alt={product.name} className="detail-image" />
        
        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="detail-description">{product.description}</p>
          <div className="price" style={{fontSize: '2rem', marginBottom: '20px'}}>
            ${product.price}
          </div>
          <button className="btn" onClick={() => addToCart(product)}>
            Añadir al Carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;