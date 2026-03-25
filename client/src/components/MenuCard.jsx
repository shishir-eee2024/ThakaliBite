import { Plus, Minus, Star, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';

const CATEGORY_EMOJI = {
  Breakfast: '🍳', Lunch: '🍱', Snacks: '🍟',
  Drinks: '🥤', Dinner: '🍛', Desserts: '🍮', default: '🍽️'
};

const CATEGORY_LABEL = {
  en: { Breakfast: 'Breakfast', Lunch: 'Lunch', Snacks: 'Snacks', Drinks: 'Drinks', Dinner: 'Dinner', Desserts: 'Desserts' },
  np: { Breakfast: 'बिहानको खाना', Lunch: 'दिउँसोको खाना', Snacks: 'खाजा', Drinks: 'पेय पदार्थ', Dinner: 'रातको खाना', Desserts: 'मिठाई' }
};

export default function MenuCard({ item }) {
  const { addToCart, updateQty, cart } = useCart();
  const { lang } = useApp();
  const inCart = cart.find(i => i._id === item._id);
  const catLabel = CATEGORY_LABEL[lang][item.category] || item.category;

  return (
    <div className={`lotus-card overflow-hidden flex flex-col ${!item.available ? 'opacity-55 grayscale' : ''}`}>
      {/* Image / Emoji area */}
      <div className="relative bg-gradient-to-br from-red-50 via-amber-50 to-orange-50 h-36 flex items-center justify-center overflow-hidden">
        {item.image
          ? <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
          : <span className="text-6xl">{CATEGORY_EMOJI[item.category] || CATEGORY_EMOJI.default}</span>
        }
        <div className="absolute top-2 left-2 bg-red-700/90 text-white text-xs px-2 py-0.5 rounded-full font-semibold backdrop-blur-sm">
          {catLabel}
        </div>
        {!item.available && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              {lang === 'en' ? 'Out of Stock' : 'स्टक छैन'}
            </span>
          </div>
        )}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500" />
      </div>

      <div className="p-2 flex flex-col flex-1">
        <h3 className="font-bold text-gray-800 text-xs leading-tight mb-0.5">{item.name}</h3>
        <p className="text-xs text-red-400 font-medium mb-1">{catLabel}</p>
        {item.description && (
          <p className="text-xs text-gray-500 mb-1.5 line-clamp-2 leading-relaxed">{item.description}</p>
        )}

        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
          <span className="flex items-center gap-0.5"><Clock size={10} /> {item.preparationTime}m</span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-amber-100">
          <span className="font-extrabold text-red-700 text-sm">₹{item.price}</span>
          {item.rating > 0 && (
            <span className="flex items-center gap-0.5 text-yellow-500 font-semibold text-xs">
              <Star size={10} fill="currentColor" /> {item.rating.toFixed(1)}
            </span>
          )}
        </div>

        {inCart ? (
          <div className="flex items-center justify-between bg-red-50 border-2 border-red-200 rounded-xl px-2 py-1 mt-2">
            <button onClick={() => updateQty(item._id, inCart.quantity - 1)}
              className="w-6 h-6 rounded-lg bg-red-100 hover:bg-red-200 flex items-center justify-center transition text-red-700 shrink-0">
              <Minus size={11} />
            </button>
            <span className="font-black text-red-700 text-xs">{inCart.quantity}</span>
            <button onClick={() => addToCart(item)}
              className="w-6 h-6 rounded-lg bg-red-600 hover:bg-red-700 flex items-center justify-center transition text-white shrink-0">
              <Plus size={11} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => addToCart(item)}
            disabled={!item.available}
            className="w-full mt-2 inline-flex items-center justify-center gap-1 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-800 hover:to-red-700 text-white py-1.5 rounded-xl text-xs font-bold transition shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus size={11} /> {lang === 'en' ? 'Add' : 'थप्नुहोस्'}
          </button>
        )}
      </div>
    </div>
  );
}
