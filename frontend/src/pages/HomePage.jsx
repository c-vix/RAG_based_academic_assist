import { useState } from 'react';
import { Plus, GraduationCap, Zap, Search } from 'lucide-react';
import { useInstitutions } from '../hooks/useInstitutions';
import InstitutionList from '../components/institutions/InstitutionList';
import InstitutionForm from '../components/institutions/InstitutionForm';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import './HomePage.css';

export default function HomePage() {
  const { institutions, loading, error, createInstitution } = useInstitutions();
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');

  if (loading) {
    return <LoadingSpinner message="Loading institutions..." />;
  }

  const filtered = institutions.filter((inst) =>
    inst.name.toLowerCase().includes(search.toLowerCase()) ||
    inst.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-page">
      {institutions.length === 0 && !error ? (
        <div className="home-hero">
          <div className="home-hero-icon">
            <GraduationCap size={36} />
          </div>
          <h1>Welcome to Academa</h1>
          <p className="home-hero-sub">
            Your AI-powered academic assistant. Add an institution and upload
            documents to start getting cited answers.
          </p>
          <button className="btn btn-primary btn-lg" onClick={() => setShowForm(true)}>
            <Plus size={17} />
            Add Your First Institution
          </button>
          <div className="home-hero-features">
            {['AI answers grounded in your documents', 'Source citations with every response', 'Support for multiple institutions'].map((t) => (
              <div className="hero-feature" key={t}>
                <Zap size={14} />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="home-header">
            <div>
              <h1>Institutions</h1>
              <p className="home-header-sub">
                Select an institution to upload documents and ask questions
              </p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>
              <Plus size={16} />
              Add Institution
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <div className="home-search-wrap">
            <Search size={15} className="home-search-icon" />
            <input
              className="home-search-input"
              type="text"
              placeholder="Search institutions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {filtered.length === 0 && search ? (
            <div className="home-no-results">
              No institutions match <strong>"{search}"</strong>
            </div>
          ) : (
            <InstitutionList institutions={filtered} />
          )}
        </>
      )}

      {showForm && (
        <InstitutionForm
          onSubmit={createInstitution}
          onClose={() => setShowForm(false)}
          existingInstitutions={institutions}
        />
      )}
    </div>
  );
}
