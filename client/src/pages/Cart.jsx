import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, Tag, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, updateQty, removeFromCart, clearCart, total } = useCart();
  const { t } = useApp();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [scheduledPickup, setScheduledPickup] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateCoupon = async () => {
    try {
      const { data } = await api.post('/orders/coupon/validate', { code: coupon });
      const discountAmt = Math.round((total * data.discountPercent) / 100);
      setDiscount(discountAmt);
      setCouponApplied(data.code);
      toast.success(`🎉 ₹${discountAmt} off!`, { icon: '🎟️' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid coupon');
    }
  };

  const placeOrder = async () => {
    if (cart.length === 0) return toast.error('Cart is empty!');
    setLoading(true);
    try {
      const { data } = await api.post('/orders', {
        items: cart.map(i => ({ menuItemId: i._id, quantity: i.quantity })),
        paymentMethod,
        scheduledPickup: scheduledPickup || undefined,
        couponCode: couponApplied || undefined
      });
      clearCart();
      toast.success(`🎟️ ${t.tokenLabel} #${data.tokenNumber} — 🙏`, { duration: 5000 });
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="px-4 py-16 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="text-xl font-black text-gray-700 mb-2">{t.cartEmpty}</h2>
        <p className="text-gray-400 text-sm mb-6">{t.addFood}</p>
        <button onClick={() => navigate('/menu')} className="btn-nepal px-8 py-3 rounded-2xl inline-block">
          🍛 {t.browseMenu}
        </button>
      </div>
    );
  }

  return (
    <div className="px-3 py-5">
      <h1 className="text-2xl font-black text-gray-800 mb-1">{t.yourCart} 🛒</h1>
      <div className="nepal-divider mb-4 rounded-full" />

      <div className="space-y-2 mb-4">
        {cart.map(item => (
          <div key={item._id} className="pashmina-card rounded-2xl p-3 flex items-center gap-3">
            <div className="text-2xl">🍽️</div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-gray-800 text-sm truncate">{item.name}</div>
              <div className="text-red-600 font-bold text-xs">₹{item.price}</div>
            </div>
            <div className="flex items-center gap-1.5">
              <button onClick={() => updateQty(item._id, item.quantity - 1)}
                className="w-7 h-7 rounded-lg bg-red-100 text-red-700 flex items-center justify-center hover:bg-red-200 transition">
                <Minus size={12} />
              </button>
              <span className="w-6 text-center font-black text-gray-800 text-sm">{item.quantity}</span>
              <button onClick={() => updateQty(item._id, item.quantity + 1)}
                className="w-7 h-7 rounded-lg bg-red-700 text-white flex items-center justify-center hover:bg-red-800 transition">
                <Plus size={12} />
              </button>
            </div>
            <div className="text-right min-w-[52px]">
              <div className="font-black text-red-700 text-sm">₹{item.price * item.quantity}</div>
              <button onClick={() => removeFromCart(item._id)} className="text-gray-300 hover:text-red-500 transition mt-0.5">
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Coupon */}
      <div className="pashmina-card rounded-2xl p-3 mb-3">
        <p className="text-xs font-bold text-gray-700 mb-2">🎟️ {t.couponCode}</p>
        <div className="flex gap-2">
          <div className="flex items-center flex-1 border-2 border-amber-200 rounded-xl bg-white overflow-hidden">
            <span className="pl-3 text-gray-400 shrink-0"><Tag size={13} /></span>
            <input type="text" value={coupon}
              onChange={e => setCoupon(e.target.value.toUpperCase())}
              className="flex-1 px-2 py-2 text-xs bg-transparent font-mono outline-none"
              placeholder="e.g. DASHAIN20" />
          </div>
          <button onClick={validateCoupon} className="btn-saffron px-3 py-2 rounded-xl text-xs shrink-0">{t.apply}</button>
        </div>
        {couponApplied && (
          <p className="text-green-700 text-xs mt-2 font-bold bg-green-50 px-3 py-1.5 rounded-lg border border-green-200">
            ✅ {couponApplied} — ₹{discount} off!
          </p>
        )}
      </div>

      {/* Scheduled Pickup */}
      <div className="pashmina-card rounded-2xl p-3 mb-3">
        <label className="block text-xs font-bold text-gray-700 mb-1.5">⏰ {t.schedulePickup}</label>
        <input type="datetime-local" value={scheduledPickup} required
          onChange={e => setScheduledPickup(e.target.value)}
          className="w-full border-2 border-amber-200 rounded-xl px-3 py-2 text-xs bg-white" />
      </div>

      {/* Payment */}
      <div className="pashmina-card rounded-2xl p-3 mb-4">
        <label className="block text-xs font-bold text-gray-700 mb-2">💳 {t.payment}</label>
        <div className="flex gap-2">
          {[{ val: 'Cash', label: `💵 ${t.payCounter}` }, { val: 'Online', label: `📱 ${t.onlinePay}` }].map(m => (
            <button key={m.val} onClick={() => setPaymentMethod(m.val)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold border-2 transition ${
                paymentMethod === m.val ? 'border-red-700 bg-red-50 text-red-700' : 'border-amber-200 text-gray-500 hover:border-red-300'
              }`}>
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="pashmina-card rounded-2xl p-3 mb-4">
        <p className="font-bold text-gray-700 mb-2 text-sm">📋 {t.summary}</p>
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between text-gray-600"><span>{t.subtotal}</span><span>₹{total}</span></div>
          {discount > 0 && <div className="flex justify-between text-green-600 font-semibold"><span>{t.discount} 🎟️</span><span>-₹{discount}</span></div>}
          <div className="border-t border-amber-200 pt-2 flex justify-between font-black text-base">
            <span>{t.total}</span><span className="text-red-700">₹{total - discount}</span>
          </div>
        </div>
      </div>

      <button onClick={placeOrder} disabled={loading}
        className="w-full btn-nepal py-3.5 rounded-2xl flex items-center justify-center gap-2 text-sm disabled:opacity-60">
        <ShoppingBag size={18} />
        {loading ? `⏳ ${t.placing}` : `${t.placeOrder} — ₹${total - discount}`}
      </button>
    </div>
  );
}
