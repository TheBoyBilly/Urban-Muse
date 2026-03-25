import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Collections from './pages/Collections';
import ProductDetail from './pages/ProductDetail';
import Atelier from './pages/Atelier';
import Concierge from './pages/Concierge';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/archive/:id" element={<ProductDetail />} />
          <Route path="/atelier" element={<Atelier />} />
          <Route path="/concierge" element={<Concierge />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
