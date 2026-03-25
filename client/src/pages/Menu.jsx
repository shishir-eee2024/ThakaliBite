import { useState, useEffect } from 'react';
import { Search, Clock, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import MenuCard from '../components/MenuCard';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';

const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Drinks', 'Dinner', 'Desserts'];
const CAT_NP = { All: 'सबै', Breakfast: 'बिहान', Lunch: 'दिउँसो', Snacks: 'खाजा', Drinks: 'पेय पदार्थ', Dinner: 'रात', Desserts: 'मिठाई' };
const CAT_EMOJI = { All: '🍽️', Breakfast: '🍳', Lunch: '🍱', Snacks: '🍟', Drinks: '🥤', Dinner: '🍛', Desserts: '🍮' };

export default function Menu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [queue, setQueue] = useState(null);
  const { count, total } = useCart();
  const { t, lang } = useApp();

  useEffect(() => { fetchMenu(); fetchQueue(); }, []);

  const fetchMenu = async () => {
    try {
      const { data } = await api.get('/menu');
      setItems(data);
    } catch { toast.error('Failed to load menu'); }
    finally { setLoading(false); }
  };

  const fetchQueue = async () => {
    try {
      const { data } = await api.get('/orders/queue/info');
      setQueue(data);
    } catch {}
  };

  const filtered = items.filter(item => {
    const matchCat = category === 'All' || item.category === category;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="px-3 py-5">
      {queue && (
        <div className="himalaya-gradient text-white rounded-2xl p-3 mb-4 flex items-center justify-between shadow-lg relative overflow-hidden">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center text-lg">🎟️</div>
            <div>
              <div className="font-black text-sm">{t.liveQueue}</div>
              <div className="text-red-200 text-xs">{queue.activeOrders} {t.ordersPrepared}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-yellow-300">{queue.estimatedWait}<span className="text-sm font-bold"> min</span></div>
            <div className="text-red-200 text-xs flex items-center gap-1 justify-end"><Clock size={10} /> {t.estWait}</div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-black text-gray-800">{t.ourMenu}</h1>
        {count > 0 && (
          <Link to="/cart" className="btn-nepal flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs pulse-nepal">
            <ShoppingCart size={15} /> {count} · ₹{total}
          </Link>
        )}
      </div>

      <div className="nepal-divider mb-4 rounded-full" />

      <div className="flex items-center gap-2 border-2 border-amber-200 rounded-xl bg-white px-3 py-2.5 mb-4 focus-within:border-red-400 transition">
        <Search size={16} className="text-gray-400 shrink-0" />
        <input
          type="text"
          placeholder={t.searchPlaceholder}
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder-gray-400"
        />
        {search && (
          <span className="w-2 h-4 bg-red-600 rounded-sm animate-pulse shrink-0" />
        )}
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition border-2 ${
              category === cat ? 'bg-red-700 text-white border-red-700 shadow-md' : 'bg-white text-gray-600 border-amber-200 hover:border-red-300'
            }`}>
            <span>{CAT_EMOJI[cat]}</span>
            <span>{lang === 'en' ? cat : CAT_NP[cat]}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-4 gap-3">
          {[...Array(6)].map((_, i) => <div key={i} className="bg-amber-50 rounded-2xl h-56 animate-pulse border border-amber-100" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-3">🍽️</div>
          <p className="text-lg font-bold text-gray-600">{t.noItemsFound}</p>
        </div>
      ) : (
        <>
          <p className="text-xs text-gray-500 mb-3 font-medium">{filtered.length} {t.itemsAvailable}</p>
          <div className="grid grid-cols-4 gap-3">
            {filtered.map(item => <MenuCard key={item._id} item={item} />)}
          </div>
        </>
      )}
    </div>
  );
}
