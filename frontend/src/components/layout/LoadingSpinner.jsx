import { Loader2 } from 'lucide-react';
import './LoadingSpinner.css';

export default function LoadingSpinner({ size = 24, message }) {
  return (
    <div className="loading-spinner">
      <Loader2 size={size} className="spinner-icon" />
      {message && <p className="spinner-message">{message}</p>}
    </div>
  );
}
