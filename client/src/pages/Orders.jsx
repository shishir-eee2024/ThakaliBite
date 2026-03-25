import { useState, useEffect } from 'react';
import { Hash, Clock, Star } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useSocket } from '../hooks/useSocket';
import OrderStatusBadge from '../components/OrderStatusBadge';
import toast from 'react-hot-toast';

const STATUS_STEPS = ['Pending', 'Accepted', 'Preparing', 'Ready', 'Completed'];
const STEP_EMOJI = { Pending: '⏳', Accepted: '✅', Preparing: '👨🍳', Ready: '🔔', Completed: '✔️' };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedbackOrder, setFeedbackOrder] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const { user } = useAuth();
  const { t } = useApp();

  useSocket(user, (updatedOrder) => {
    setOrders(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
    if (updatedOrder.status === 'Ready')
      toast.success(`🔔 ${t.tokenLabel} #${updatedOrder.tokenNumber} ${t.ready}!`, { duration: 7000 });
    else if (updatedOrder.status === 'Accepted')
      toast.success(`✅ ${t.tokenLabel} #${updatedOrder.tokenNumber} ${t.accepted}!`);
    else if (updatedOrder.status === 'Preparing')
      toast(`👨🍳 ${t.tokenLabel} #${updatedOrder.tokenNumber} ${t.preparing}...`, { icon: '🍳' });
    else if (updatedOrder.status === 'Rejected')
      toast.error(`❌ ${t.tokenLabel} #${updatedOrder.tokenNumber} ${t.rejected}`);
  });

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders/my');
      setOrders(data);
    } catch { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  const submitFeedback = async () => {
    try {
      await api.patch(`/orders/${feedbackOrder}/feedback`, { rating, comment });
      toast.success('🙏 Feedback submitted!');
      setFeedbackOrder(null);
      setComment('');
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit feedback');
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20 text-red-700">
      <div className="text-5xl mb-4 animate-bounce">🍛</div>
      <p className="font-bold text-lg">{t.loadingOrders}</p>
    </div>
  );

  return (
    <div className="w-full px-4 py-6">
      <h1 className="text-2xl font-black text-gray-800 mb-1">{t.myOrders} 📋</h1>
      <div className="nepal-divider mb-5 rounded-full" />

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-7xl mb-4">📭</div>
          <p className="text-xl font-bold text-gray-600">{t.noOrders}</p>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map(order => (
            <div key={order._id} className="pashmina-card rounded-2xl overflow-hidden shadow-md">
              <div className="h-1 bg-gradient-to-r from-red-700 via-yellow-400 to-red-700" />

              <div className="p-4 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="token-badge flex items-center gap-1.5">
                    <Hash size={15} /><span className="text-lg">{order.tokenNumber}</span>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>
                <div className="text-right">
                  <div className="font-black text-red-700 text-lg">₹{order.totalAmount}</div>
                  <div className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleString()}</div>
                </div>
              </div>

              {order.status !== 'Rejected' && (
                <div className="px-4 py-3 bg-red-50/50 border-t border-amber-100">
                  <div className="flex items-center">
                    {STATUS_STEPS.map((step, i) => {
                      const currentIdx = STATUS_STEPS.indexOf(order.status);
                      const done = i <= currentIdx;
                      const active = i === currentIdx;
                      return (
                        <div key={step} className="flex items-center flex-1">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all border-2 ${
                            active ? 'bg-red-700 text-white border-red-700 scale-110 shadow-md pulse-nepal' :
                            done ? 'bg-red-100 text-red-700 border-red-300' : 'bg-gray-100 text-gray-400 border-gray-200'
                          }`}>
                            {done ? STEP_EMOJI[step] : i + 1}
                          </div>
                          {i < STATUS_STEPS.length - 1 && (
                            <div className={`flex-1 h-1 mx-1 rounded-full transition-all ${i < currentIdx ? 'bg-red-400' : 'bg-gray-200'}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between mt-1.5">
                    {STATUS_STEPS.map(step => (
                      <div key={step} className="text-center" style={{ width: '20%' }}>
                        <div className="text-xs text-gray-400 font-medium">{t[step.toLowerCase()]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 border-t border-amber-100">
                <div className="space-y-1.5 mb-3">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-700 font-medium">{item.name} <span className="text-gray-400">×{item.quantity}</span></span>
                      <span className="font-bold text-red-700">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                  {order.discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600 font-semibold border-t border-dashed border-green-200 pt-1 mt-1">
                      <span>🎟️ {order.couponCode}</span><span>-₹{order.discount}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-400 mb-3 flex-wrap">
                  <span className="flex items-center gap-1"><Clock size={11} /> ~{order.estimatedTime} min</span>
                  <span>• {order.paymentMethod}</span>
                </div>

                <div className="flex gap-2 flex-wrap">
                  {order.status === 'Completed' && !order.feedback?.rating && (
                    <button onClick={() => { setFeedbackOrder(order._id); setRating(5); setComment(''); }}
                      className="text-xs bg-red-50 border border-red-200 text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-100 transition font-semibold flex items-center gap-1">
                      <Star size={11} /> {t.rateOrder}
                    </button>
                  )}
                  {order.feedback?.rating && (
                    <span className="text-xs text-yellow-600 flex items-center gap-1 font-semibold bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-200">
                      <Star size={11} fill="currentColor" /> {order.feedback.rating}/5
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {feedbackOrder && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="pashmina-card rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <div className="nepal-divider mb-4 rounded-full" />
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">🙏</div>
              <h3 className="text-lg font-black text-gray-800">{t.rateYourOrder}</h3>
            </div>
            <div className="flex gap-1 justify-center mb-4">
              {[1,2,3,4,5].map(s => (
                <button key={s} onClick={() => setRating(s)}
                  className={`text-4xl transition-transform hover:scale-110 ${s <= rating ? 'text-yellow-400' : 'text-gray-200'}`}>★</button>
              ))}
            </div>
            <textarea placeholder={t.tellExperience} value={comment} onChange={e => setComment(e.target.value)}
              className="w-full border-2 border-amber-200 rounded-xl p-3 text-sm mb-4 resize-none bg-white" rows={3} />
            <div className="flex gap-3">
              <button onClick={() => setFeedbackOrder(null)}
                className="flex-1 border-2 border-amber-200 py-2.5 rounded-xl text-sm font-bold text-gray-600 hover:bg-amber-50 transition">
                {t.cancel}
              </button>
              <button onClick={submitFeedback} className="flex-1 btn-nepal py-2.5 rounded-xl text-sm">
                {t.submitFeedback} 🙏
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
