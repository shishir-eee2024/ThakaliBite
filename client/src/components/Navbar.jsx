import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, User, LayoutDashboard, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { t, lang, dark, toggleLang, toggleDark } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="sticky top-0 z-50">
      <div className="dhaka-stripe h-1.5" />

      <nav className="himalaya-gradient text-white shadow-xl">
        <div className="px-3 h-14 flex items-center justify-between gap-2">

          {/* LEFT — Language + Dark + Login/Register when logged out */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 bg-white/15 border border-white/25 px-2.5 py-1.5 rounded-xl text-xs font-black hover:bg-white/25 transition"
              title="Toggle Language"
            >
              <span>{lang === 'en' ? 'नेपाली' : 'ENGLISH'}</span>
            </button>
            <button
              onClick={toggleDark}
              className="bg-white/15 border border-white/25 p-1.5 rounded-xl hover:bg-white/25 transition"
              title="Toggle Dark Mode"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

          </div>

          {/* CENTER — Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-1 justify-center">
            <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center text-lg border border-white/20 group-hover:bg-white/25 transition">
              🍛
            </div>
            <div className="text-center">
              <div className="font-extrabold text-sm leading-tight tracking-wide">ThakaliBite</div>
              <div className="text-red-200 text-xs leading-tight font-medium" style={{ fontFamily: "'Tiro Devanagari Nepali', serif" }}>
                थकाली भोजन
              </div>
            </div>
          </Link>

          {/* RIGHT — Nav links */}
          <div className="flex items-center gap-1 shrink-0">
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <Link to="/admin" className="flex items-center gap-1 bg-white/15 hover:bg-white/25 px-2.5 py-1.5 rounded-xl transition text-xs font-semibold border border-white/20">
                    <LayoutDashboard size={14} /> {t.adminPanel}
                  </Link>
                ) : (
                  <>
                    <Link to="/menu" className="hover:bg-white/20 px-2.5 py-1.5 rounded-xl transition text-xs font-semibold">🍽️ {t.menu}</Link>
                    <Link to="/orders" className="hover:bg-white/20 px-2.5 py-1.5 rounded-xl transition text-xs font-semibold">📋 {t.orders}</Link>
                    <Link to="/cart" className="hover:bg-white/20 px-2.5 py-1.5 rounded-xl transition flex items-center gap-1 text-xs font-semibold">
                      <ShoppingCart size={16} /> {t.cart}
                      {count > 0 && (
                        <span className="bg-yellow-400 text-red-900 text-xs px-1.5 py-0.5 rounded-full font-black shadow-md leading-none">
                          {count}
                        </span>
                      )}
                    </Link>
                  </>
                )}
                <button onClick={handleLogout} className="hover:bg-white/20 p-1.5 rounded-xl transition" title={t.logout}>
                  <LogOut size={15} />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="inline-flex items-center justify-center border-2 border-white/40 text-white font-bold px-4 py-1.5 rounded-xl hover:bg-white/15 transition text-xs min-w-[64px]">{t.login}</Link>
                <Link to="/register" className="inline-flex items-center justify-center bg-yellow-400 text-red-900 font-bold px-4 py-1.5 rounded-xl hover:bg-yellow-300 transition text-xs shadow-md min-w-[72px]">{t.register}</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="h-0.5 bg-gradient-to-r from-red-900 via-yellow-400 to-red-900" />
    </div>
  );
}
