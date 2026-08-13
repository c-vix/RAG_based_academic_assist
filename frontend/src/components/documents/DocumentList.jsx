import { FileText } from 'lucide-react';
import DocumentRow from './DocumentRow';
import './DocumentList.css';

export default function DocumentList({ documents, onDelete }) {
  if (documents.length === 0) {
    return (
      <div className="empty-state">
        <FileText size={40} className="empty-state-icon" />
        <h3>No documents yet</h3>
        <p>Upload PDF files to build the knowledge base for this institution.</p>
      </div>
    );
  }

  return (
    <div className="doc-list">
      <div className="doc-list-header">
        <span>{documents.length} document{documents.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="doc-list-items">
        {documents.map((doc) => (
          <DocumentRow key={doc.id} document={doc} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
