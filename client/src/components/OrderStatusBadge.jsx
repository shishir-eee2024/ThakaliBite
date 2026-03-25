import { useApp } from '../context/AppContext';

const STATUS_CONFIG = {
  Pending:   { color: 'bg-amber-100 text-amber-800 border border-amber-300',    emoji: '⏳' },
  Accepted:  { color: 'bg-blue-100 text-blue-800 border border-blue-300',       emoji: '✅' },
  Preparing: { color: 'bg-orange-100 text-orange-800 border border-orange-300', emoji: '👨🍳' },
  Ready:     { color: 'bg-green-100 text-green-800 border border-green-300',    emoji: '🔔' },
  Completed: { color: 'bg-gray-100 text-gray-700 border border-gray-300',       emoji: '✔️' },
  Rejected:  { color: 'bg-red-100 text-red-700 border border-red-300',          emoji: '❌' },
};

export default function OrderStatusBadge({ status }) {
  const { t } = useApp();
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Pending;
  const label = t[status?.toLowerCase()] || status;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${cfg.color}`}>
      {cfg.emoji} {label}
    </span>
  );
}
