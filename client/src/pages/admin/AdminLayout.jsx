import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, UtensilsCrossed, ClipboardList, Tag, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

import { useApp } from '../../context/AppContext';

const links = (t) => [
  { to: '/admin',         label: t.dashboard,        icon: <LayoutDashboard size={18} />, end: true },
  { to: '/admin/orders',  label: t.ordersManagement, icon: <ClipboardList size={18} /> },
  { to: '/admin/menu',    label: t.menuManagement,   icon: <UtensilsCrossed size={18} /> },
  { to: '/admin/coupons', label: t.coupons,          icon: <Tag size={18} /> },
];

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const { t } = useApp();
  const navLinks = links(t);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-60 admin-sidebar text-white flex flex-col shadow-2xl">
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-red-700 flex items-center justify-center text-xl shadow-inner">🍛</div>
            <div>
              <div className="font-black text-base leading-tight">ThakaliBite</div>
              <div className="text-yellow-400 text-xs font-semibold">Admin Panel</div>
            </div>
          </div>
          <div className="nepal-divider mt-3 rounded-full opacity-60" />
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {navLinks.map(link => (
            <NavLink
              key={link.to} to={link.to} end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition group ${
                  isActive
                    ? 'bg-red-700 text-white shadow-md'
                    : 'text-gray-400 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span className="opacity-80">{link.icon}</span>
              <div>{link.label}</div>
            </NavLink>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-2 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-red-900 font-black text-sm">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">{user?.name}</div>
              <div className="text-xs text-yellow-400">{t.administrator}</div>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-400 hover:bg-red-700/30 hover:text-white transition font-medium"
          >
            <LogOut size={16} /> {t.logout}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto bg-amber-50/50">
        {/* Top stripe */}
        <div className="dhaka-stripe h-1" />
        <Outlet />
      </main>
    </div>
  );
}
