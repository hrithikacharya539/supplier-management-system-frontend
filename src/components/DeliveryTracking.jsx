import { useState, useEffect } from 'react';
import api from '../services/api';
import './DeliveryTracking.css';

const DeliveryTracking = () => {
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

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="delivery-tracking">
      <h2>Delivery Tracking</h2>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Supplier</th>
            <th>Status</th>
            <th>Dispatch</th>
            <th>Delivery</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.orderId}>
              <td>{order.orderId}</td>
              <td>{order.supplier?.supplierName || 'N/A'}</td>
              <td>{order.orderStatus}</td>
              <td>{order.orderDate}</td>
              <td>{order.orderStatus === 'Delivered' ? order.orderDate : 'Pending'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="statuses">
        <h3>Statuses:</h3>
        <ul>
          <li>Pending</li>
          <li>Dispatched</li>
          <li>In Transit</li>
          <li>Delivered</li>
        </ul>
      </div>
    </div>
  );
};

export default DeliveryTracking;