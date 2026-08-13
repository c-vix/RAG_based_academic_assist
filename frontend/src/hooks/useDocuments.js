import { useState, useEffect, useCallback } from 'react';

const docsKey = (institutionId) => `academa_docs_${institutionId}`;

function loadDocs(institutionId) {
  try {
    const data = localStorage.getItem(docsKey(institutionId));
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveDocs(institutionId, docs) {
  localStorage.setItem(docsKey(institutionId), JSON.stringify(docs));
}

export function useDocuments(institutionId) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDocuments = useCallback(() => {
    if (!institutionId) return;
    setLoading(true);
    setDocuments(loadDocs(institutionId));
    setLoading(false);
  }, [institutionId]);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const uploadDocument = async (file) => {
    if (file.type !== 'application/pdf') throw new Error('Only PDF files are supported');
    if (file.size > 20 * 1024 * 1024) throw new Error('File must be under 20MB');

    setUploading(true);
    setError(null);

    await new Promise((r) => setTimeout(r, 1200));

    const doc = {
      id: crypto.randomUUID(),
      filename: file.name,
      file_size: file.size,
      page_count: Math.floor(Math.random() * 40) + 5,
      chunk_count: Math.floor(Math.random() * 120) + 20,
      created_at: new Date().toISOString(),
    };

    const current = loadDocs(institutionId);
    const next = [...current, doc];
    saveDocs(institutionId, next);
    setDocuments(next);

    const institutions = JSON.parse(localStorage.getItem('academa_institutions') || '[]');
    const updated = institutions.map((inst) =>
      inst.id === institutionId ? { ...inst, document_count: next.length } : inst
    );
    localStorage.setItem('academa_institutions', JSON.stringify(updated));

    setUploading(false);
    return doc;
  };

  const deleteDocument = async (docId) => {
    const current = loadDocs(institutionId);
    const next = current.filter((d) => d.id !== docId);
    saveDocs(institutionId, next);
    setDocuments(next);

    const institutions = JSON.parse(localStorage.getItem('academa_institutions') || '[]');
    const updated = institutions.map((inst) =>
      inst.id === institutionId ? { ...inst, document_count: next.length } : inst
    );
    localStorage.setItem('academa_institutions', JSON.stringify(updated));
  };

  return {
    documents,
    loading,
    uploading,
    error,
    refetch: fetchDocuments,
    uploadDocument,
    deleteDocument,
  };
}
