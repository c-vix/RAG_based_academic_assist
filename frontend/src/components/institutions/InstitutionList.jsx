import InstitutionCard from './InstitutionCard';
import './InstitutionList.css';

export default function InstitutionList({ institutions }) {
  return (
    <div className="institution-grid">
      {institutions.map((inst) => (
        <InstitutionCard key={inst.id} institution={inst} />
      ))}
    </div>
  );
}
