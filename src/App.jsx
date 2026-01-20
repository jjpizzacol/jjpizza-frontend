import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import ProductMenu from './components/ProductMenu';
import Footer from './components/Footer';
import Cart from './components/Cart';
import CartButton from './components/CartButton';
import './App.css';

function App() {
  return (
    <CartProvider>
      <div className="app">
        <Header />
        <main className="main-content">
          <ProductMenu />
        </main>
        <Footer />
        <Cart />
        <CartButton />
      </div>
    </CartProvider>
  );
}

export default App;
