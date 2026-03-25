import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import api from '../../utils/api';

import { useApp } from '../../context/AppContext';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { t } = useApp();

  useEffect(() => {
    api.get('/analytics/dashboard')
      .then(({ data }) => setStats(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20 text-red-700">
      <div className="text-5xl mb-4 animate-bounce">📊</div>
      <p className="font-bold">Loading dashboard...</p>
    </div>
  );

  const weeklyData = stats?.weeklyRevenue?.map(d => ({ day: DAYS[d._id - 1] || 'Day', revenue: d.revenue, orders: d.orders })) || [];
  const hourlyData = stats?.hourlyOrders?.map(d => ({ hour: `${d._id}:00`, orders: d.count })) || [];

  const cards = [
    { label: t.todayOrders,  np: '', value: stats?.todayOrders,           icon: '🛒', color: 'from-blue-600 to-blue-500' },
    { label: t.todayRevenue,  np: '', value: `₹${stats?.todayRevenue}`,    icon: '💰', color: 'from-green-600 to-green-500' },
    { label: t.pendingOrders, np: '', value: stats?.pendingOrders,          icon: '⏳', color: 'from-red-700 to-red-600' },
    { label: t.totalOrders,   np: '', value: stats?.totalOrders,            icon: '📋', color: 'from-purple-600 to-purple-500' },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-800">{t.dashboard} 📊</h1>
        <p className="text-red-400 text-sm font-medium">Real-time canteen analytics</p>
      </div>
      <div className="nepal-divider mb-6 rounded-full" />

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(card => (
          <div key={card.label} className={`bg-gradient-to-br ${card.color} text-white rounded-2xl p-5 shadow-lg relative overflow-hidden`}>
            <div className="absolute top-3 right-3 text-3xl opacity-20">{card.icon}</div>
            <div className="text-3xl mb-1">{card.icon}</div>
            <div className="text-3xl font-black">{card.value}</div>
            <div className="text-sm font-semibold opacity-90 mt-1">{card.label}</div>
            <div className="text-xs opacity-60 font-medium" style={{ fontFamily: "'Tiro Devanagari Nepali', serif" }}>{card.np}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="pashmina-card rounded-2xl p-5">
          <h3 className="font-black text-gray-700 mb-1">{t.weeklyRevenue}</h3>
          <p className="text-xs text-gray-400 mb-4">Last 7 days performance</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#fef3c7" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #fde68a', background: '#fffbeb' }}
                formatter={(v) => [`₹${v}`, 'Revenue']}
              />
              <Bar dataKey="revenue" fill="#b91c1c" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="pashmina-card rounded-2xl p-5">
          <h3 className="font-black text-gray-700 mb-1">{t.peakHours}</h3>
          <p className="text-xs text-gray-400 mb-4">Today's order distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#fef3c7" />
              <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#6b7280' }} />
              <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #fde68a', background: '#fffbeb' }} />
              <Line type="monotone" dataKey="orders" stroke="#b91c1c" strokeWidth={2.5} dot={{ fill: '#b91c1c', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Popular Items */}
      <div className="pashmina-card rounded-2xl p-5">
        <h3 className="font-black text-gray-700 mb-1">🔥 {t.mostPopular}</h3>
        <p className="text-xs text-gray-400 mb-4">Top selling menu items</p>
        <div className="space-y-4">
          {stats?.popularItems?.map((item, i) => (
            <div key={item._id} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-black shadow-md ${
                i === 0 ? 'bg-yellow-500' : i === 1 ? 'bg-gray-400' : i === 2 ? 'bg-amber-600' : 'bg-red-300'
              }`}>
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-sm font-bold text-gray-700 mb-1">
                  <span>{item._id}</span>
                  <span className="text-red-700">{item.count} sold · ₹{item.revenue}</span>
                </div>
                <div className="bg-amber-100 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-red-700 to-red-500 h-2 rounded-full transition-all"
                    style={{ width: `${(item.count / (stats.popularItems[0]?.count || 1)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
          {!stats?.popularItems?.length && (
            <div className="text-center py-8 text-gray-400">
              <div className="text-4xl mb-2">📊</div>
              <p>{t.noData}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
