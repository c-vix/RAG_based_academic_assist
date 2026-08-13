import { useState } from 'react';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';
import './SourceCard.css';

export default function SourceCard({ source }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="source-card">
      <button
        className="source-card-toggle"
        onClick={() => setExpanded(!expanded)}
      >
        <FileText size={14} className="source-card-icon" />
        <span className="source-card-name">{source.document_name}</span>
        {source.page_number != null && (
          <span className="source-card-page">p. {source.page_number}</span>
        )}
        {source.relevance_score != null && (
          <span className="source-card-score">
            {Math.round(source.relevance_score * 100)}%
          </span>
        )}
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {expanded && (
        <div className="source-card-content">
          <p>{source.content}</p>
        </div>
      )}
    </div>
  );
}
