import React from 'react';
import { X } from 'lucide-react';
import { sectionMeta } from '../models/appConfig';
import { formatCell, titleCase } from '../utils/formatters';

/**
 * Details card view displaying all fields of a specific record.
 */
export function DetailsView({ row, section, onBack }) {
  return (
    <section className="panel details-panel">
      <button className="ghost-button" onClick={onBack} style={{ marginBottom: '1.5rem' }}>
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
      <p className="muted-copy" style={{ marginTop: '2rem' }}>
        {sectionMeta[section].label} record ID #{row.id}
      </p>
    </section>
  );
}
