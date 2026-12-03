import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wholesale from './pages/Wholesale';
import Guide from './pages/Guide';

function ProductRoute() {
  const { id } = useParams();
  return <ProductDetail key={id} id={id} />;
}

function StoreRoutes() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <Navbar />
      <main id="contenido">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Products />} />
          <Route path="/producto/:id" element={<ProductRoute />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/checkout" element={<Navigate replace to="/carrito" />} />
          <Route path="/login" element={<Navigate replace to="/productos" />} />
          <Route path="/mayoreo" element={<Wholesale />} />
          <Route path="/guia" element={<Guide />} />
          <Route path="*" element={<div className="container page"><h1>Página no encontrada</h1><Link to="/productos" className="button">Ver catálogo</Link></div>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return <BrowserRouter><StoreRoutes /></BrowserRouter>;
}
