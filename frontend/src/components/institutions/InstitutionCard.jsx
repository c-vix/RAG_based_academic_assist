import { useNavigate } from 'react-router-dom';
import { Building2, School, FileText, ArrowRight } from 'lucide-react';
import './InstitutionCard.css';

export default function InstitutionCard({ institution }) {
  const navigate = useNavigate();
  const Icon = institution.type === 'university' ? Building2 : School;

  return (
    <div
      className="institution-card card card-interactive"
      onClick={() => navigate(`/institution/${institution.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/institution/${institution.id}`);
        }
      }}
    >
      <div className="card-body">
        <div className="inst-card-header">
          <div className="inst-card-icon">
            <Icon size={20} />
          </div>
          <span className="badge badge-orange">{institution.type}</span>
        </div>

        <h3 className="inst-card-name">{institution.name}</h3>

        {institution.description && (
          <p className="inst-card-desc">{institution.description}</p>
        )}

        <div className="inst-card-footer">
          <span className="inst-card-docs">
            <FileText size={14} />
            {institution.document_count || 0} document{(institution.document_count || 0) !== 1 ? 's' : ''}
          </span>
          <span className="inst-card-action">
            Open <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}
