import { useState, useEffect, useCallback } from 'react';
import { Hash, Phone, RefreshCw, Trash2 } from 'lucide-react';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useSocket } from '../../hooks/useSocket';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import toast from 'react-hot-toast';

const FILTERS = ['All', 'Pending', 'Accepted', 'Preparing', 'Ready', 'Completed', 'Rejected'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { t } = useApp();

  const STATUS_ACTIONS = {
    Pending:   [{ label: t.accept, status: 'Accepted', color: 'bg-blue-600 hover:bg-blue-700' }, { label: t.reject, status: 'Rejected', color: 'bg-red-600 hover:bg-red-700' }],
    Accepted:  [{ label: t.startPreparing, status: 'Preparing', color: 'bg-orange-500 hover:bg-orange-600' }],
    Preparing: [{ label: t.markReady, status: 'Ready', color: 'bg-green-600 hover:bg-green-700' }],
    Ready:     [{ label: t.complete, status: 'Completed', color: 'bg-gray-600 hover:bg-gray-700' }],
  };

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = filter !== 'All' ? `?status=${filter}` : '';
      const { data } = await api.get(`/orders${params}`);
      setOrders(data);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useSocket(user,
    (updated) => {
      setOrders(prev => {
        const exists = prev.find(o => o._id === updated._id);
        if (!exists) return prev;
        if (filter !== 'All' && updated.status !== filter) return prev.filter(o => o._id !== updated._id);
        return prev.map(o => o._id === updated._id ? updated : o);
      });
    },
    (newOrder) => {
      toast.success(`🆕 ${t.tokenLabel} #${newOrder.tokenNumber} — ${newOrder.user?.name}`, { duration: 5000 });
      if (filter === 'All' || filter === 'Pending') setOrders(prev => [newOrder, ...prev]);
    }
  );

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const updateStatus = async (orderId, status) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status });
      toast.success(`✅ ${t[status.toLowerCase()]}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const deleteOrder = async (orderId) => {
    if (!window.confirm('Delete this order?')) return;
    try {
      await api.delete(`/orders/${orderId}`);
      setOrders(prev => prev.filter(o => o._id !== orderId));
      toast.success('Order deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to delete order');
    }
  };

  const filterLabel = (f) => f === 'All' ? (t.totalOrders === 'Total Orders' ? 'All' : 'सबै') : t[f.toLowerCase()] || f;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-black text-gray-800">{t.ordersManagement} 📋</h1>
        <button onClick={fetchOrders} className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-700 transition font-semibold bg-white border border-amber-200 px-3 py-2 rounded-xl">
          <RefreshCw size={15} /> {t.refresh}
        </button>
      </div>
      <div className="nepal-divider mb-5 rounded-full" />

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition border-2 ${
              filter === f ? 'bg-red-700 text-white border-red-700 shadow-md' : 'bg-white text-gray-600 border-amber-200 hover:border-red-300 hover:text-red-700'
            }`}>
            {filterLabel(f)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center py-16 text-red-700">
          <div className="text-4xl mb-3 animate-bounce">🍛</div>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-6xl mb-3">📭</div>
          <p className="font-semibold text-lg">{t.noOrdersFound}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="pashmina-card rounded-2xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-red-700 via-yellow-400 to-red-700" />
              <div className="p-4 flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="token-badge flex items-center gap-1.5 text-sm">
                    <Hash size={14} /><span className="text-base font-black">{order.tokenNumber}</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">{order.user?.name || 'Unknown'}</div>
                    {order.user?.phone && (
                      <div className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><Phone size={11} /> {order.user.phone}</div>
                    )}
                    <div className="text-xs text-gray-400 mt-0.5">
                      {new Date(order.createdAt).toLocaleTimeString()} · {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <OrderStatusBadge status={order.status} />
                  <div className="font-black text-red-700 text-lg mt-1">₹{order.totalAmount}</div>
                  <div className="text-xs text-gray-400">{order.paymentMethod}</div>
                </div>
              </div>

              <div className="px-4 pb-4 border-t border-amber-100 pt-3">
                <div className="space-y-1 mb-3">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm text-gray-600">
                      <span className="font-medium">{item.name} <span className="text-gray-400">×{item.quantity}</span></span>
                      <span className="font-bold text-red-700">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                  {order.discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600 font-semibold">
                      <span>🎟️ {t.discount}</span><span>-₹{order.discount}</span>
                    </div>
                  )}
                </div>
                {order.scheduledPickup && (
                  <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg mb-3 font-semibold">
                    ⏰ {new Date(order.scheduledPickup).toLocaleString()}
                  </p>
                )}
                {STATUS_ACTIONS[order.status] && (
                  <div className="flex gap-2 flex-wrap mt-2">
                    {STATUS_ACTIONS[order.status].map(action => (
                      <button key={action.status} onClick={() => updateStatus(order._id, action.status)}
                        className={`${action.color} text-white px-4 py-2 rounded-xl text-sm font-bold transition`}>
                        {action.label}
                      </button>
                    ))}
                    <button onClick={() => deleteOrder(order._id)}
                      className="ml-auto flex items-center gap-1.5 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-xl text-sm font-bold transition border border-red-200">
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                )}
                {!STATUS_ACTIONS[order.status] && (
                  <div className="flex justify-end mt-2">
                    <button onClick={() => deleteOrder(order._id)}
                      className="flex items-center gap-1.5 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-xl text-sm font-bold transition border border-red-200">
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
