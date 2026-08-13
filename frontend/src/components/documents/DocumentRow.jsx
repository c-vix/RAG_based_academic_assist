import { useState } from 'react';
import { FileText, Trash2, Loader2 } from 'lucide-react';
import './DocumentRow.css';

export default function DocumentRow({ document, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm(`Delete "${document.filename}"? This will also remove its data from the knowledge base.`)) {
      return;
    }
    try {
      setDeleting(true);
      await onDelete(document.id);
    } catch {
      setDeleting(false);
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className={`doc-row ${deleting ? 'deleting' : ''}`}>
      <div className="doc-row-icon">
        <FileText size={18} />
      </div>
      <div className="doc-row-info">
        <span className="doc-row-name">{document.filename}</span>
        <span className="doc-row-meta">
          {formatSize(document.file_size)}
          {document.page_count != null && ` · ${document.page_count} pages`}
          {document.chunk_count != null && ` · ${document.chunk_count} chunks`}
        </span>
      </div>
      <button
        className="btn btn-icon btn-ghost btn-sm doc-row-delete"
        onClick={handleDelete}
        disabled={deleting}
        title="Delete document"
      >
        {deleting ? <Loader2 size={15} className="spinner-icon" /> : <Trash2 size={15} />}
      </button>
    </div>
  );
}
