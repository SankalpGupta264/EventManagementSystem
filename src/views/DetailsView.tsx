import { X } from 'lucide-react';
import { sectionMeta } from '../models/appConfig';
import { Entity, Section } from '../models/types';
import { formatCell, titleCase } from '../utils/formatters';

type DetailsViewProps = {
  row: Entity;
  section: Section;
  onBack: () => void;
};

export function DetailsView({ row, section, onBack }: DetailsViewProps) {
  return (
    <section className="panel details-panel">
      <button className="ghost-button" onClick={onBack}>
        <X size={17} /> Close
      </button>
      <div className="details-grid">
        {Object.entries(row).map(([key, value]) => (
          <div key={key}>
            <small>{titleCase(key)}</small>
            <strong>{formatCell(value)}</strong>
          </div>
        ))}
      </div>
      <p className="muted-copy">{sectionMeta[section].label} record #{row.id}</p>
    </section>
  );
}
