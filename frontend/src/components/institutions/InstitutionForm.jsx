import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, GraduationCap, School } from 'lucide-react';
import './InstitutionForm.css';

export default function InstitutionForm({ onSubmit, onClose, initial, existingInstitutions = [] }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: initial?.name || '',
    type: initial?.type || 'university',
    description: initial?.description || '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  const suggestRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (suggestRef.current && !suggestRef.current.contains(e.target) &&
          inputRef.current && !inputRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleNameChange = (e) => {
    const val = e.target.value;
    setForm({ ...form, name: val });

    if (!initial && val.trim().length >= 2) {
      const matches = existingInstitutions.filter((inst) =>
        inst.name.toLowerCase().includes(val.toLowerCase())
      );
      setSuggestions(matches);
      setShowSuggestions(matches.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (inst) => {
    onClose();
    navigate(`/institution/${inst.id}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const duplicate = existingInstitutions.find(
      (inst) => inst.name.toLowerCase() === form.name.trim().toLowerCase() && inst.id !== initial?.id
    );
    if (duplicate) {
      setError(`"${duplicate.name}" already exists. Click it in the suggestions to open it.`);
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await onSubmit(form);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initial ? 'Edit Institution' : 'Add Institution'}</h2>
          <button className="btn btn-icon btn-ghost" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-fields">
              <div className="input-group">
                <label className="input-label" htmlFor="inst-name">Name</label>
                <div className="inst-name-wrap">
                  <input
                    id="inst-name"
                    ref={inputRef}
                    className="input-field"
                    type="text"
                    placeholder="e.g. University of Colombo"
                    value={form.name}
                    onChange={handleNameChange}
                    onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                    autoComplete="off"
                    required
                    autoFocus
                  />
                  {showSuggestions && (
                    <ul className="inst-suggestions" ref={suggestRef}>
                      <li className="inst-suggestions-label">Existing institutions</li>
                      {suggestions.map((inst) => (
                        <li key={inst.id}>
                          <button
                            type="button"
                            className="inst-suggestion-item"
                            onClick={() => handleSelectSuggestion(inst)}
                          >
                            <span className="inst-suggestion-icon">
                              {inst.type === 'university'
                                ? <GraduationCap size={14} />
                                : <School size={14} />}
                            </span>
                            <span className="inst-suggestion-name">{inst.name}</span>
                            <span className="inst-suggestion-type">{inst.type}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="inst-type">Type</label>
                <select
                  id="inst-type"
                  className="input-field"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="university">University</option>
                  <option value="school">School</option>
                </select>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="inst-desc">Description</label>
                <textarea
                  id="inst-desc"
                  className="input-field"
                  placeholder="Brief description of the institution..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                />
              </div>

              {error && <div className="alert alert-error">{error}</div>}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting || !form.name.trim()}
            >
              {submitting ? 'Saving...' : initial ? 'Save Changes' : 'Add Institution'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
