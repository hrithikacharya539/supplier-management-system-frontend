import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './PlaceOrder.css';

const PlaceOrder = () => {
  const [formData, setFormData] = useState({
    supplierId: '',
    quantity: 10,
    price: 200,
    total: 2000,
    orderStatus: 'Pending'
  });
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await api.get('/suppliers');
      setSuppliers(response.data);
    } catch (err) {
      console.error('Failed to fetch suppliers');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'quantity' || name === 'price') {
        updated.total = updated.quantity * updated.price;
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        supplier: { supplierId: parseInt(formData.supplierId) },
        orderDate: new Date().toISOString().split('T')[0], // Today's date
        totalAmount: parseFloat(formData.total),
        orderStatus: formData.orderStatus
      };
      await api.post('/orders', payload);
      navigate('/orders');
    } catch (err) {
      alert('Failed to place order');
      setLoading(false);
    }
  };

  return (
    <div className="place-order">
      <h2>Place Order</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Supplier</label>
          <select name="supplierId" value={formData.supplierId} onChange={handleChange} required>
            <option value="">Select Supplier</option>
            {suppliers.map(supplier => (
              <option key={supplier.supplierId} value={supplier.supplierId}>
                {supplier.supplierName}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Quantity</label>
          <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Total</label>
          <input type="number" step="0.01" name="total" value={formData.total} readOnly />
        </div>
        <div className="form-group">
          <label>Status</label>
          <select name="orderStatus" value={formData.orderStatus} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Placing...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
};

export default PlaceOrder;