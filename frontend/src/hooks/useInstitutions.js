import { useState, useCallback } from 'react';

const STORAGE_KEY = 'academa_institutions';

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveToStorage(institutions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(institutions));
}

export function useInstitutions() {
  const [institutions, setInstitutions] = useState(() => loadFromStorage());
  const [loading] = useState(false);
  const [error] = useState(null);

  const persist = (next) => {
    setInstitutions(next);
    saveToStorage(next);
  };

  const createInstitution = useCallback(async (data) => {
    const created = {
      id: crypto.randomUUID(),
      name: data.name,
      type: data.type,
      description: data.description || '',
      document_count: 0,
      created_at: new Date().toISOString(),
    };
    const next = [...loadFromStorage(), created];
    persist(next);
    return created;
  }, []);

  const updateInstitution = useCallback(async (id, data) => {
    const current = loadFromStorage();
    const updated = current.map((inst) =>
      inst.id === id ? { ...inst, ...data } : inst
    );
    persist(updated);
    return updated.find((inst) => inst.id === id);
  }, []);

  const deleteInstitution = useCallback(async (id) => {
    const current = loadFromStorage();
    persist(current.filter((inst) => inst.id !== id));
    localStorage.removeItem(`academa_docs_${id}`);
  }, []);

  const refetch = useCallback(() => {
    setInstitutions(loadFromStorage());
  }, []);

  return {
    institutions,
    loading,
    error,
    refetch,
    createInstitution,
    updateInstitution,
    deleteInstitution,
  };
}
