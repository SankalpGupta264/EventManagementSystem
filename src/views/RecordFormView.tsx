import { useState } from 'react';
import { sectionMeta } from '../models/appConfig';
import { emptyRecord, statusOptions } from '../models/seedData';
import { Entity, Section } from '../models/types';
import { titleCase } from '../utils/formatters';

type RecordFormViewProps = {
  section: Section;
  seed: Entity;
  onCancel: () => void;
  onSave: (record: Entity) => void;
};

export function RecordFormView({ section, seed, onCancel, onSave }: RecordFormViewProps) {
  const [record, setRecord] = useState<Entity>({ ...seed });
  const keys = Object.keys(emptyRecord[section]);

  function update(key: string, value: string | number | boolean) {
    setRecord((current) => ({ ...current, [key]: value }));
  }

  return (
    <section className="panel form-panel">
      <form onSubmit={(event) => { event.preventDefault(); onSave(record); }}>
        <div className="form-grid">
          {keys.map((key) => (
            <label key={key}>
              {titleCase(key)}
              {key === 'status' ? (
                <select value={String(record[key])} onChange={(event) => update(key, event.target.value)}>
                  {statusOptions.concat(['Paid', 'Pending']).map((option) => <option key={option}>{option}</option>)}
                </select>
              ) : typeof emptyRecord[section][key] === 'boolean' ? (
                <select value={String(record[key])} onChange={(event) => update(key, event.target.value === 'true')}>
                  <option value="true">Available</option>
                  <option value="false">Unavailable</option>
                </select>
              ) : (
                <input
                  required
                  type={key.toLowerCase().includes('date') ? 'date' : typeof emptyRecord[section][key] === 'number' ? 'number' : 'text'}
                  value={String(record[key] ?? '')}
                  onChange={(event) => update(key, typeof emptyRecord[section][key] === 'number' ? Number(event.target.value) : event.target.value)}
                />
              )}
            </label>
          ))}
        </div>
        <div className="form-actions">
          <button type="button" className="ghost-button" onClick={onCancel}>Cancel</button>
          <button type="submit" className="primary-button">Save {sectionMeta[section].label}</button>
        </div>
      </form>
    </section>
  );
}
