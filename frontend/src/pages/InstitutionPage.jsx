import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ChevronLeft,
  FileText,
  MessageSquare,
  Settings,
  Trash2,
  Building2,
  School,
} from 'lucide-react';
import { useDocuments } from '../hooks/useDocuments';
import DocumentUpload from '../components/documents/DocumentUpload';
import DocumentList from '../components/documents/DocumentList';
import ChatInterface from '../components/chat/ChatInterface';
import InstitutionForm from '../components/institutions/InstitutionForm';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import './InstitutionPage.css';

function loadInstitutions() {
  try {
    return JSON.parse(localStorage.getItem('academa_institutions') || '[]');
  } catch {
    return [];
  }
}

export default function InstitutionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [institution, setInstitution] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('documents');
  const [showEdit, setShowEdit] = useState(false);

  const {
    documents,
    loading: docsLoading,
    uploading,
    uploadDocument,
    deleteDocument,
  } = useDocuments(id);

  useEffect(() => {
    const inst = loadInstitutions().find((i) => i.id === id);
    if (inst) {
      setInstitution(inst);
    }
    setLoading(false);
  }, [id]);

  const handleUpdate = async (data) => {
    const all = loadInstitutions();
    const updated = { ...institution, ...data };
    const next = all.map((i) => (i.id === id ? updated : i));
    localStorage.setItem('academa_institutions', JSON.stringify(next));
    setInstitution(updated);
  };

  const handleDelete = () => {
    if (!window.confirm(`Delete "${institution.name}" and all its documents? This cannot be undone.`)) return;
    const all = loadInstitutions();
    localStorage.setItem('academa_institutions', JSON.stringify(all.filter((i) => i.id !== id)));
    localStorage.removeItem(`academa_docs_${id}`);
    navigate('/');
  };

  if (loading) return <LoadingSpinner message="Loading institution..." />;

  if (!institution) {
    return (
      <div className="inst-page-error">
        <div className="alert alert-error">Institution not found.</div>
        <Link to="/" className="btn btn-secondary" style={{ marginTop: 16 }}>
          Back to Home
        </Link>
      </div>
    );
  }

  const Icon = institution.type === 'university' ? Building2 : School;

  return (
    <div className="inst-page">
      <Link to="/institutions" className="inst-page-back">
        <ChevronLeft size={16} />
        All Institutions
      </Link>

      <div className="inst-page-header">
        <div className="inst-page-info">
          <div className="inst-page-icon">
            <Icon size={24} />
          </div>
          <div>
            <h1>{institution.name}</h1>
            <div className="inst-page-meta">
              <span className="badge badge-orange">
                {institution.type}
              </span>
              {institution.description && (
                <span className="inst-page-desc">{institution.description}</span>
              )}
            </div>
          </div>
        </div>
        <div className="inst-page-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => setShowEdit(true)}>
            <Settings size={15} />
            Edit
          </button>
          <button
            className="btn btn-ghost btn-sm"
            onClick={handleDelete}
            style={{ color: 'var(--red-600)' }}
          >
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'documents' ? 'active' : ''}`}
          onClick={() => setActiveTab('documents')}
        >
          <FileText size={16} />
          Documents
          {documents.length > 0 && (
            <span className="badge badge-gray">{documents.length}</span>
          )}
        </button>
        <button
          className={`tab ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          <MessageSquare size={16} />
          Chat
        </button>
      </div>

      <div className="inst-page-content">
        {activeTab === 'documents' && (
          <div className="inst-docs-panel">
            <DocumentUpload onUpload={uploadDocument} uploading={uploading} />
            {docsLoading ? (
              <LoadingSpinner message="Loading documents..." />
            ) : (
              <DocumentList documents={documents} onDelete={deleteDocument} />
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <ChatInterface institutionId={id} documentCount={documents.length} />
        )}
      </div>

      {showEdit && (
        <InstitutionForm
          initial={institution}
          onSubmit={handleUpdate}
          onClose={() => setShowEdit(false)}
        />
      )}
    </div>
  );
}
