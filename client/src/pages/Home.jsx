import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

const FEATURES = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'];
const FEATURE_ICONS = ['⚡', '🎟️', '⏰', '📅', '⭐', '📊'];

const popularDishes = [
  { nameEn: 'Thakali Set', nameNp: 'थकाली सेट', price: 180, emoji: '🍛', tag: 'Best Seller' },
  { nameEn: 'Dal Bhat',    nameNp: 'दाल भात',   price: 120, emoji: '🥘', tag: 'Traditional' },
  { nameEn: 'Steam Momo',  nameNp: 'मम',         price: 80,  emoji: '🥟', tag: 'Popular' },
  { nameEn: 'Sel Roti',    nameNp: 'सेल रोटी',  price: 40,  emoji: '🍩', tag: 'Festive' },
];

export default function Home() {
  const { user } = useAuth();
  const { t, lang } = useApp();

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <div className="nepal-pattern-bg text-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 opacity-10">
          <svg viewBox="0 0 1200 200" className="w-full">
            <polygon points="0,200 150,60 300,120 500,20 700,100 900,30 1100,90 1200,50 1200,200" fill="white" />
          </svg>
        </div>
        <div className="absolute top-6 right-6 w-28 h-28 rounded-full border-4 border-yellow-400/20 opacity-40" />
        <div className="absolute bottom-6 left-6 w-20 h-20 rounded-full border-4 border-yellow-400/15 opacity-40" />

        <div className="w-full px-6 py-16 flex flex-col items-center text-center relative z-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-yellow-400/60" />
            <span className="text-yellow-400 font-black text-2xl">#</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-yellow-400/60" />
          </div>
          <h1 className="text-5xl font-black mb-1 tracking-tight drop-shadow-lg">ThakaliBite</h1>
          <p className="text-yellow-300 text-xl font-bold mb-2" style={{ fontFamily: "'Tiro Devanagari Nepali', serif" }}>
            थकाली भोजनालय
          </p>
          <p className="text-yellow-200 text-lg font-bold mb-8 tracking-wide">{t.tagline1}</p>

          <div className="flex gap-3 justify-center flex-wrap">
            {user ? (
              <Link to={user.role === 'admin' ? '/admin' : '/menu'}
                className="btn-saffron text-base px-8 py-3 rounded-xl font-bold inline-flex items-center justify-center min-w-[160px]">
                {user.role === 'admin' ? `📊 ${t.adminDashboard}` : `🍛 ${t.browseMenu}`}
              </Link>
            ) : (
              <>
                <Link to="/register"
                  className="btn-saffron text-base px-8 py-3 rounded-xl font-bold inline-flex items-center justify-center min-w-[140px]">
                  🚀 {t.getStarted}
                </Link>
                <Link to="/login"
                  className="border-2 border-yellow-400/60 text-white font-bold px-8 py-3 rounded-xl hover:bg-white/10 transition text-base inline-flex items-center justify-center min-w-[140px]">
                  {t.login}
                </Link>
              </>
            )}
          </div>

          <div className="flex justify-center gap-8 mt-10 flex-wrap">
            {[['🍽️', '50+', t.items], ['👥', '500+', t.students], ['⚡', '<20min', t.order], ['⭐', '4.8', t.rating]].map(([icon, val, label]) => (
              <div key={label} className="text-center">
                <div className="text-xl mb-0.5">{icon}</div>
                <div className="text-xl font-black text-yellow-300">{val}</div>
                <div className="text-red-200 text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="nepal-divider" />

      {/* Popular Dishes */}
      <div className="bg-amber-50 py-10 px-4">
        <h2 className="section-title text-xl mb-6">🍛 {t.popularDishes}</h2>
        <div className="grid grid-cols-2 gap-3">
          {popularDishes.map(dish => (
            <div key={dish.nameEn} className="lotus-card p-4 text-center group cursor-pointer">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-200">{dish.emoji}</div>
              <div className="festive-tag mb-1.5 inline-block">{dish.tag}</div>
              <h3 className="font-bold text-gray-800 text-sm">{lang === 'en' ? dish.nameEn : dish.nameNp}</h3>
              <p className="font-extrabold text-red-700 mt-1">₹{dish.price}</p>
            </div>
          ))}
        </div>
        {!user && (
          <div className="text-center mt-6">
            <Link to="/register" className="btn-nepal inline-block px-8 py-3">{t.viewFullMenu}</Link>
          </div>
        )}
      </div>

      <div className="nepal-divider" />

      {/* Features */}
      <div className="w-full py-10 px-4">
        <h2 className="section-title text-xl mb-6">✨ {t.whyUs}</h2>
        <div className="grid grid-cols-2 gap-4">
          {FEATURES.map((key, i) => (
            <div key={key} className="lotus-card p-4 flex flex-col">
              <div className="text-2xl mb-2">{FEATURE_ICONS[i]}</div>
              <h3 className="font-bold text-gray-800 text-sm mb-1 leading-snug">{t[`${key}t`]}</h3>
              <p className="text-gray-500 text-xs leading-relaxed break-words">{t[`${key}d`]}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="nepal-divider" />

      {/* CTA */}
      <div className="nepal-pattern-bg text-white py-12 text-center px-4 relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-4xl mb-3">🙏</div>
          <h2 className="text-2xl font-black mb-2">{t.readyToOrder}</h2>
          <p className="text-red-200 mb-6 text-sm">{t.joinStudents}</p>
          {!user && (
            <Link to="/register" className="btn-saffron text-base px-10 py-3 inline-block">{t.startOrdering}</Link>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
        <div className="flex items-center justify-center mb-2">
          <span className="text-white font-bold"><span className="text-yellow-400">#</span>ThakaliBite</span>
        </div>
        <div className="nepal-divider w-24 mx-auto mb-2" />
        <p className="text-xs">{t.footer}</p>
      </footer>
    </div>
  );
}
