import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Suppliers from './components/Suppliers';
import AddSupplier from './components/AddSupplier';
import Products from './components/Products';
import AddProduct from './components/AddProduct';
import Orders from './components/Orders';
import PlaceOrder from './components/PlaceOrder';
import DeliveryTracking from './components/DeliveryTracking';
import Reports from './components/Reports';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/add-supplier" element={<AddSupplier />} />
        <Route path="/products" element={<Products />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/delivery" element={<DeliveryTracking />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Router>
  );
}

export default App;
