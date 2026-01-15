import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); // Para redirigir al usuario tras el login

  const handleLogin = async (e) => {
    e.preventDefault();
    const auth = getAuth(); // Obtenemos el servicio de autenticación

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Si funciona, redirigimos al Admin
      navigate('/admin');
    } catch (error) {
      setError("Credenciales incorrectas. Inténtalo de nuevo.");
      console.error(error);
    }
  };

  return (
    <div className="container" style={{maxWidth: '400px', marginTop: '50px'}}>
      <div style={{
        background: 'white', 
        padding: '30px', 
        borderRadius: '12px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{textAlign: 'center', marginBottom: '20px', color: '#00a8e8'}}>Acceso Admin 🔒</h2>
        
        <form onSubmit={handleLogin}>
          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Email:</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd'}}
              placeholder="admin@tienda.com"
              required
            />
          </div>

          <div style={{marginBottom: '20px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Contraseña:</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd'}}
              placeholder="******"
              required
            />
          </div>

          {error && <p style={{color: 'red', marginBottom: '15px', fontSize: '0.9rem'}}>{error}</p>}

          <button type="submit" className="btn">Entrar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;