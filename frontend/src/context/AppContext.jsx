import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);
const SAVED_EVENTS_KEY = 'campus_saved_events';

function readSavedEvents() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_EVENTS_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function AppProvider({ children }) {
  const [saved, setSaved] = useState(readSavedEvents);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_EVENTS_KEY, JSON.stringify(saved));
    } catch {
      // The app remains usable if browser storage is unavailable.
    }
  }, [saved]);

  const toggleSaved = (id) => {
    if (!id) return;
    setSaved((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id]
    );
  };

  const value = useMemo(() => ({ saved, toggleSaved }), [saved]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}
