import { useState, useEffect } from 'react';
import { Plus, Tag } from 'lucide-react';
import api from '../../utils/api';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';

const EMPTY = { code: '', discountPercent: 10, maxUses: 100, expiresAt: '' };

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const { t } = useApp();

  useEffect(() => { fetchCoupons(); }, []);

  const fetchCoupons = async () => {
    try {
      const { data } = await api.get('/orders/coupons');
      setCoupons(data);
    } catch {
      toast.error('Failed to load coupons');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        discountPercent: Number(form.discountPercent),
        maxUses: Number(form.maxUses),
        expiresAt: form.expiresAt || undefined,
      };
      await api.post('/orders/coupons', payload);
      toast.success('Coupon created! 🎟️');
      setShowForm(false);
      setForm(EMPTY);
      fetchCoupons();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create coupon');
    } finally {
      setLoading(false);
    }
  };

  const toggleCoupon = async (id, active) => {
    try {
      await api.patch(`/orders/coupons/${id}`, { active: !active });
      fetchCoupons();
    } catch {
      toast.error('Failed to update coupon');
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-black text-gray-800">{t.coupons} 🎟️</h1>
          <p className="text-red-400 text-sm font-medium" style={{ fontFamily: "'Tiro Devanagari Nepali', serif" }}>
            छुट कुपनहरू
          </p>
        </div>
        <button
          onClick={() => { setShowForm(true); setForm(EMPTY); }}
          className="btn-nepal flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm"
        >
          <Plus size={18} /> {t.createCoupon}
        </button>
      </div>
      <div className="nepal-divider mb-6 rounded-full" />

      {/* Create Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="pashmina-card rounded-3xl p-6 w-full max-w-md shadow-2xl">
            <div className="nepal-divider mb-4 rounded-full" />
            <h2 className="text-lg font-black text-gray-800 mb-4">🎟️ Create New Coupon</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-bold text-gray-700">Coupon Code *</label>
                <input
                  required value={form.code}
                  onChange={e => setForm({ ...form, code: e.target.value.toUpperCase().replace(/\s/g, '') })}
                  className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white font-mono uppercase tracking-widest"
                  placeholder="DASHAIN20"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-bold text-gray-700">Discount %</label>
                  <input
                    required type="number" min="1" max="100" value={form.discountPercent}
                    onChange={e => setForm({ ...form, discountPercent: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Max Uses</label>
                  <input
                    type="number" min="1" value={form.maxUses}
                    onChange={e => setForm({ ...form, maxUses: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">Expires At (optional)</label>
                <input
                  type="datetime-local" value={form.expiresAt}
                  onChange={e => setForm({ ...form, expiresAt: e.target.value })}
                  className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white"
                />
              </div>
              <div className="flex gap-3 pt-1">
                <button
                  type="button" onClick={() => setShowForm(false)}
                  className="flex-1 border-2 border-amber-200 py-2.5 rounded-xl text-sm font-bold text-gray-600 hover:bg-amber-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit" disabled={loading}
                  className="flex-1 btn-nepal py-2.5 rounded-xl text-sm disabled:opacity-60"
                >
                  {loading ? 'Creating...' : 'Create Coupon'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map(coupon => (
          <div key={coupon._id} className={`pashmina-card rounded-2xl p-5 border-2 transition ${coupon.active ? 'border-green-300' : 'border-gray-200 opacity-60'}`}>
            <div className="h-1 bg-gradient-to-r from-red-700 via-yellow-400 to-red-700 rounded-full mb-4" />
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Tag size={18} className="text-red-700" />
                <span className="font-mono font-black text-lg text-gray-800 tracking-widest">{coupon.code}</span>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${coupon.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {coupon.active ? '✅ Active' : '⏸️ Inactive'}
              </span>
            </div>

            <div className="text-4xl font-black text-red-700 mb-1">{coupon.discountPercent}%</div>
            <div className="text-sm text-gray-500 font-semibold mb-1">OFF on all orders</div>

            <div className="text-sm text-gray-500 space-y-1 mb-3">
              <div className="flex justify-between">
                <span>Used</span>
                <span className="font-bold text-gray-700">{coupon.usedCount} / {coupon.maxUses}</span>
              </div>
              {coupon.expiresAt && (
                <div className="flex justify-between">
                  <span>Expires</span>
                  <span className="font-bold text-gray-700">{new Date(coupon.expiresAt).toLocaleDateString()}</span>
                </div>
              )}
            </div>

            <div className="bg-amber-100 rounded-full h-2 mb-3">
              <div
                className="bg-gradient-to-r from-red-700 to-red-500 h-2 rounded-full transition-all"
                style={{ width: `${Math.min((coupon.usedCount / coupon.maxUses) * 100, 100)}%` }}
              />
            </div>

            <button
              onClick={() => toggleCoupon(coupon._id, coupon.active)}
              className={`w-full py-2 rounded-xl text-sm font-bold transition ${
                coupon.active
                  ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                  : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
              }`}
            >
              {coupon.active ? 'Deactivate' : 'Activate'}
            </button>
          </div>
        ))}

        {coupons.length === 0 && (
          <div className="col-span-3 text-center py-16 text-gray-400">
            <div className="text-6xl mb-3">🎟️</div>
            <p className="font-semibold text-lg">{t.noCoupons}</p>
            <p className="text-sm mt-1">Create festival coupons like DASHAIN20, TIHAR15</p>
          </div>
        )}
      </div>
    </div>
  );
}
