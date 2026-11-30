import React, { createContext, useContext, useEffect, useState } from 'react';

export type UserRole = 'traveler' | 'supplier' | 'admin';

const ROLE_STORAGE_KEY = 'ghumio_mock_session_role_v1';

interface SessionContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

function loadInitialRole(): UserRole {
  if (!import.meta.env.DEV) {
    return 'traveler';
  }
  try {
    const saved = localStorage.getItem(ROLE_STORAGE_KEY);
    if (saved === 'traveler' || saved === 'supplier' || saved === 'admin') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'traveler';
}

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>(loadInitialRole);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    try {
      localStorage.setItem(ROLE_STORAGE_KEY, role);
    } catch {
      // Ignore storage errors
    }
  }, [role]);

  const setRole = (nextRole: UserRole) => {
    setRoleState(nextRole);
  };

  return (
    <SessionContext.Provider value={{ role, setRole }}>
      {children}
    </SessionContext.Provider>
  );
};

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return ctx;
}
