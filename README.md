#Tienda de Natación - E-commerce Profesional

Este proyecto es una aplicación de comercio electrónico completa desarrollada con **React**, **Firebase** y **Stripe**. 
Permite la gestión integral de un catálogo de productos de natación, un sistema de carrito inteligente y una pasarela de pago real en modo de prueba.

##Características Principales

###Cliente (Frontend)
- **Catálogo Dinámico:** Listado de productos recuperados en tiempo real desde Firebase Firestore.
- **Filtros por Categoría:** Navegación optimizada (Bañadores, Gafas, Gorros, Entrenamiento).
- **Detalles de Producto:** Rutas dinámicas para ver información específica de cada artículo.
- **Carrito de Compra:** Gestión de cantidades, suma de subtotales y persistencia durante la sesión.
- **Pasarela de Pago Stripe:** Integración real con `react-stripe-js` para validación de tarjetas en modo test.

###Administración (Backend & Seguridad)
- **Autenticación:** Panel protegido mediante Firebase Authentication (solo acceso para administradores).
- **Gestión de Inventario:** Formulario para añadir nuevos productos a la base de datos.
- **Control de Ventas:** Listado de pedidos realizados con detalles del cliente y ID de pago de Stripe.

## Tecnologías Utilizadas

- **React.js:** (Hooks: `useState`, `useEffect`, `useContext`, `useNavigate`).
- **React Router Dom:** Gestión de navegación y rutas protegidas.
- **Firebase:** - *Firestore:* Base de datos NoSQL para productos y pedidos.
- **Authentication:** Registro y login de administrador.
- **Stripe API:** Procesamiento de pagos seguro.
- **CSS3:** Diseño responsivo y moderno (estilos personalizados).

##Configuración e Instalación

**Clonar el repositorio:**
   ```bash
   git clone [https://github.com/GerardCano2006/Swimmers_online_store]