import React from 'react';
import { useNavigate } from 'react-router';
import { Shield, User, Briefcase } from 'lucide-react';
import { useSession, UserRole } from '../../context/SessionContext';

const ROLES: { id: UserRole; label: string; route: string; icon: React.ReactNode }[] = [
  { id: 'traveler', label: 'Traveler', route: '/', icon: <User className="w-3.5 h-3.5" /> },
  { id: 'supplier', label: 'Supplier', route: '/partner', icon: <Briefcase className="w-3.5 h-3.5" /> },
  { id: 'admin', label: 'Admin', route: '/admin', icon: <Shield className="w-3.5 h-3.5" /> },
];

export const DevRoleSwitcher: React.FC = () => {
  const { role, setRole } = useSession();
  const navigate = useNavigate();

  if (!import.meta.env.DEV) {
    return null;
  }

  const handleSelectRole = (next: (typeof ROLES)[number]) => {
    setRole(next.id);
    navigate(next.route);
  };

  return (
    <div
      className="fixed bottom-4 left-4 z-50 flex items-center gap-1 rounded-full bg-brand-navy/95 text-white px-2.5 py-1.5 shadow-lg border border-white/15 backdrop-blur-sm text-xs"
      role="region"
      aria-label="Developer role switcher"
    >
      <span className="px-1.5 text-[10px] font-bold uppercase tracking-wider text-white/60">
        Dev Role
      </span>
      {ROLES.map((item) => {
        const active = role === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectRole(item)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold transition-colors ${
              active
                ? 'bg-brand-primary text-white'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
