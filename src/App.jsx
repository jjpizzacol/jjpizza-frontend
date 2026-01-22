import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Header from './components/Header';
import ProductMenu from './components/ProductMenu';
import Footer from './components/Footer';
import Cart from './components/Cart';
import CartButton from './components/CartButton';
import Login from './components/Login';
import AdminPanel from './components/AdminPanel';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <CartProvider>
            <div className="app">
              <Routes>
                {/* Rutas Públicas */}
                <Route path="/" element={
                  <>
                    <Header />
                    <main className="main-content">
                      <ProductMenu />
                    </main>
                    <Footer />
                    <CartButton />
                    <Cart />
                  </>
                } />

                <Route path="/login" element={<Login />} />

                {/* Rutas Protegidas de Administración */}
                <Route path="/admin" element={
                  <ProtectedRoute>
                    <AdminPanel />
                  </ProtectedRoute>
                } />
              </Routes>
            </div>
          </CartProvider>
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
