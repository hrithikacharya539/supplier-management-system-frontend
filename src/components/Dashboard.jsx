import { useState, useEffect } from 'react';
import api from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalSuppliers: 0,
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [suppliersRes, productsRes, ordersRes] = await Promise.all([
        api.get('/suppliers'),
        api.get('/products'),
        api.get('/orders')
      ]);
      const suppliers = suppliersRes.data;
      const products = productsRes.data;
      const orders = ordersRes.data;
      const pendingOrders = orders.filter(order => order.orderStatus === 'Pending').length;

      setStats({
        totalSuppliers: suppliers.length,
        totalProducts: products.length,
        totalOrders: orders.length,
        pendingOrders
      });
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch stats');
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="stats">
        <div className="stat">
          <h3>Total Suppliers</h3>
          <p>{stats.totalSuppliers}</p>
        </div>
        <div className="stat">
          <h3>Total Products</h3>
          <p>{stats.totalProducts}</p>
        </div>
        <div className="stat">
          <h3>Total Orders</h3>
          <p>{stats.totalOrders}</p>
        </div>
        <div className="stat">
          <h3>Pending Orders</h3>
          <p>{stats.pendingOrders}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;