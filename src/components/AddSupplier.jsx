import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './AddSupplier.css';

const AddSupplier = () => {
  const [formData, setFormData] = useState({
    supplierName: '',
    email: '',
    phone: '',
    address: '',
    status: 'Active'
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/suppliers', formData);
      navigate('/suppliers');
    } catch (err) {
      alert('Failed to add supplier');
      setLoading(false);
    }
  };

  return (
    <div className="add-supplier">
      <h2>Add Supplier</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Supplier Name</label>
          <input type="text" name="supplierName" value={formData.supplierName} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea name="address" value={formData.address} onChange={handleChange} required></textarea>
        </div>
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register Supplier'}
        </button>
      </form>
    </div>
  );
};

export default AddSupplier;