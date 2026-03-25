import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { t } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`${t.welcomeBack} ${user.name}!`);
      navigate(user.role === 'admin' ? '/admin' : '/menu');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      <div className="nepal-pattern-bg text-white px-6 py-10 text-center relative overflow-hidden">
        <div className="absolute top-4 right-4 w-20 h-20 rounded-full border-4 border-yellow-400/20 opacity-40" />
        <div className="absolute bottom-2 left-4 w-14 h-14 rounded-full border-4 border-yellow-400/15 opacity-40" />
        <div className="relative z-10">
          <div className="text-5xl mb-2">🍛</div>
          <h1 className="text-2xl font-black">ThakaliBite</h1>
          <p className="text-yellow-300 font-bold text-sm mt-1" style={{ fontFamily: "'Tiro Devanagari Nepali', serif" }}>
            थकाली भोजनालय
          </p>
        </div>
      </div>

      <div className="flex-1 px-4 py-6">
        <div className="pashmina-card rounded-3xl p-6 shadow-xl">
          <div className="nepal-divider mb-5 rounded-full" />
          <h2 className="text-xl font-black text-gray-800 mb-0.5">{t.welcomeBack}</h2>
          <p className="text-gray-500 text-sm mb-5">{t.loginContinue}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">📧 {t.email}</label>
              <input type="email" required value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full border-2 border-amber-200 rounded-xl px-4 py-3 text-sm bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">🔒 {t.password}</label>
              <input type="password" required value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full border-2 border-amber-200 rounded-xl px-4 py-3 text-sm bg-white" />
            </div>
            <button type="submit" disabled={loading} className="w-full btn-nepal py-3.5 rounded-xl text-sm disabled:opacity-60">
              {loading ? `⏳ ${t.loggingIn}` : t.loginBtn}
            </button>
          </form>

          <div className="nepal-divider mt-5 mb-4 rounded-full" />
          <p className="text-center text-sm text-gray-500">
            {t.newHere}{' '}
            <Link to="/register" className="text-red-700 font-bold hover:underline">{t.createAccount}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
