import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import api from '../../utils/api';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';

const CATEGORIES = ['Breakfast', 'Lunch', 'Snacks', 'Drinks', 'Dinner', 'Desserts'];
const EMPTY = { name: '', description: '', price: '', category: 'Lunch', preparationTime: 10, image: '', available: true };

export default function AdminMenu() {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const { t } = useApp();

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    try {
      const { data } = await api.get('/menu');
      setItems(data);
    } catch {
      toast.error('Failed to load menu items');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, price: Number(form.price), preparationTime: Number(form.preparationTime) };
      if (editId) {
        await api.put(`/menu/${editId}`, payload);
        toast.success('Item updated! ✅');
      } else {
        await api.post('/menu', payload);
        toast.success('Item added! 🍽️');
      }
      setShowForm(false);
      setForm(EMPTY);
      setEditId(null);
      fetchItems();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save item');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      description: item.description || '',
      price: item.price,
      category: item.category,
      preparationTime: item.preparationTime,
      image: item.image || '',
      available: item.available,
    });
    setEditId(item._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this menu item?')) return;
    try {
      await api.delete(`/menu/${id}`);
      toast.success('Item deleted');
      fetchItems();
    } catch {
      toast.error('Failed to delete item');
    }
  };

  const toggleAvailability = async (item) => {
    try {
      await api.patch(`/menu/${item._id}/availability`, { available: !item.available });
      fetchItems();
    } catch {
      toast.error('Failed to update availability');
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-black text-gray-800">{t.menuManagement} 🍽️</h1>
          <p className="text-red-400 text-sm font-medium" style={{ fontFamily: "'Tiro Devanagari Nepali', serif" }}>
            परिकार व्यवस्थापन
          </p>
        </div>
        <button
          onClick={() => { setShowForm(true); setForm(EMPTY); setEditId(null); }}
          className="btn-nepal flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm"
        >
          <Plus size={18} /> {t.addItem}
        </button>
      </div>
      <div className="nepal-divider mb-6 rounded-full" />

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="pashmina-card rounded-3xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="nepal-divider mb-4 rounded-full" />
            <h2 className="text-lg font-black text-gray-800 mb-4">
              {editId ? '✏️ Edit Menu Item' : '➕ Add New Item'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="text-sm font-bold text-gray-700">Item Name *</label>
                  <input
                    required value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white"
                    placeholder="e.g. Dal Bhat Tarkari"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Price (₹) *</label>
                  <input
                    required type="number" min="1" value={form.price}
                    onChange={e => setForm({ ...form, price: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white"
                    placeholder="120"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Prep Time (min)</label>
                  <input
                    type="number" min="1" value={form.preparationTime}
                    onChange={e => setForm({ ...form, preparationTime: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-bold text-gray-700">Category *</label>
                  <select
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white"
                  >
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-bold text-gray-700">Description</label>
                  <textarea
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 resize-none bg-white"
                    rows={2} placeholder="Short description of the dish..."
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-bold text-gray-700">Image URL (optional)</label>
                  <input
                    value={form.image}
                    onChange={e => setForm({ ...form, image: e.target.value })}
                    className="w-full border-2 border-amber-200 rounded-xl px-3 py-2.5 text-sm mt-1 bg-white"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div className="col-span-2 flex items-center gap-3">
                  <label className="text-sm font-bold text-gray-700">Available</label>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, available: !form.available })}
                    className={`transition ${form.available ? 'text-green-500' : 'text-gray-300'}`}
                  >
                    {form.available ? <ToggleRight size={36} /> : <ToggleLeft size={36} />}
                  </button>
                  <span className={`text-sm font-semibold ${form.available ? 'text-green-600' : 'text-gray-400'}`}>
                    {form.available ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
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
                  {loading ? 'Saving...' : editId ? 'Update Item' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Items Table */}
      {fetching ? (
        <div className="flex justify-center py-16 text-red-700">
          <div className="text-4xl animate-bounce">🍽️</div>
        </div>
      ) : (
        <div className="pashmina-card rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-amber-200">
                {['Item', 'Category', 'Price', 'Prep', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-gray-600 font-bold text-xs uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-50">
              {items.map(item => (
                <tr key={item._id} className="hover:bg-amber-50/50 transition">
                  <td className="px-4 py-3">
                    <div className="font-bold text-gray-800">{item.name}</div>
                    {item.description && (
                      <div className="text-xs text-gray-400 truncate max-w-xs mt-0.5">{item.description}</div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-lg text-xs font-bold">{item.category}</span>
                  </td>
                  <td className="px-4 py-3 font-black text-red-700">₹{item.price}</td>
                  <td className="px-4 py-3 text-gray-500 font-medium">{item.preparationTime}m</td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleAvailability(item)} className="flex items-center gap-1 text-sm font-semibold">
                      {item.available
                        ? <><ToggleRight size={22} className="text-green-500" /><span className="text-green-600">Available</span></>
                        : <><ToggleLeft size={22} className="text-gray-400" /><span className="text-gray-400">Out of Stock</span></>
                      }
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-500 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded-lg transition"
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="text-red-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <div className="text-5xl mb-3">🍽️</div>
              <p className="font-semibold">{t.noMenuItems}</p>
              <p className="text-sm mt-1">Click "Add Item" to get started</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
