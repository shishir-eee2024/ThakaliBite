import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-amber-50 gap-4">
        <div className="text-6xl animate-bounce">🍛</div>
        <p className="text-red-700 font-bold text-lg">Loading ThakaliBite...</p>
        <p className="text-red-400 text-sm" style={{ fontFamily: "'Tiro Devanagari Nepali', serif" }}>
          लोड हुँदैछ...
        </p>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  if (!adminOnly && user.role === 'admin') return <Navigate to="/admin" replace />;

  // If children passed (user routes), render children
  // If no children (admin nested routes), render Outlet
  return children ?? <Outlet />;
}
