import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch orders');
      setLoading(false);
    }
  };

  const updateOrderStatus = async (id, status) => {
    const newStatus = prompt('Enter new status:', status);
    if (newStatus) {
      try {
        await api.put(`/orders/${id}/status?status=${newStatus}`);
        fetchOrders(); // Refresh the list
      } catch (err) {
        alert('Failed to update order status');
      }
    }
  };

  const deleteOrder = async (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await api.delete(`/orders/${id}`);
        fetchOrders(); // Refresh the list
      } catch (err) {
        alert('Failed to delete order');
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="orders">
      <h2>Orders</h2>
      <Link to="/place-order" className="add-btn">+ Place Order</Link>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Supplier</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.orderId}>
              <td>{order.orderId}</td>
              <td>{order.supplier?.supplierName || 'N/A'}</td>
              <td>{order.orderDate}</td>
              <td>${order.totalAmount}</td>
              <td>{order.orderStatus}</td>
              <td>
                <button onClick={() => updateOrderStatus(order.orderId, order.orderStatus)}>Update Status</button>
                <button onClick={() => deleteOrder(order.orderId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;