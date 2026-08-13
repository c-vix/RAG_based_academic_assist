import { useState, useRef } from 'react';
import { Upload, FileUp, AlertCircle } from 'lucide-react';
import './DocumentUpload.css';

export default function DocumentUpload({ onUpload, uploading }) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const validateFile = (file) => {
    if (file.type !== 'application/pdf') {
      return 'Only PDF files are supported';
    }
    if (file.size > 20 * 1024 * 1024) {
      return 'File size must be under 20MB';
    }
    return null;
  };

  const handleFile = async (file) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    try {
      await onUpload(file);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  return (
    <div className="doc-upload-wrapper">
      <div
        className={`doc-upload-zone ${dragActive ? 'drag-active' : ''} ${uploading ? 'uploading' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !uploading && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          onChange={handleChange}
          className="sr-only"
        />
        <div className="doc-upload-icon">
          {uploading ? <FileUp size={24} /> : <Upload size={24} />}
        </div>
        {uploading ? (
          <>
            <p className="doc-upload-title">Uploading & processing...</p>
            <p className="doc-upload-hint">
              Extracting text and building embeddings
            </p>
          </>
        ) : (
          <>
            <p className="doc-upload-title">
              Drop a PDF here or click to browse
            </p>
            <p className="doc-upload-hint">PDF files up to 20MB</p>
          </>
        )}
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginTop: 12 }}>
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          {error}
        </div>
      )}
    </div>
  );
}
