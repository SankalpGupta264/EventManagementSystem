import { Plus, Search } from 'lucide-react';
import { sectionMeta, tableColumns } from '../models/appConfig';
import { Entity, Section } from '../models/types';
import { formatCell, titleCase } from '../utils/formatters';

type DataSectionViewProps = {
  section: Section;
  rows: Entity[];
  query: string;
  onQuery: (value: string) => void;
  onCreate: () => void;
  onDetails: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

export function DataSectionView({
  section,
  rows,
  query,
  onQuery,
  onCreate,
  onDetails,
  onEdit,
  onDelete
}: DataSectionViewProps) {
  return (
    <section className="panel data-panel">
      <div className="data-toolbar">
        <label className="search-box">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder={`Search ${sectionMeta[section].label.toLowerCase()}`}
          />
        </label>
        <button className="primary-button compact" onClick={onCreate}>
          <Plus size={18} /> New
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {tableColumns[section].map((column) => <th key={column}>{titleCase(column)}</th>)}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={Number(row.id)}>
                {tableColumns[section].map((column) => <td key={column}>{formatCell(row[column])}</td>)}
                <td className="actions">
                  <button onClick={() => onDetails(Number(row.id))}>View</button>
                  <button onClick={() => onEdit(Number(row.id))}>Edit</button>
                  <button className="danger" onClick={() => onDelete(Number(row.id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
