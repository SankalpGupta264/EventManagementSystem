import React from 'react';
import { Plus, Search } from 'lucide-react';
import { sectionMeta, tableColumns } from '../models/appConfig';
import { formatCell, titleCase } from '../utils/formatters';

/**
 * Renders a data table representing listing data with search filtering
 * and CRUD actions (view details, edit form, delete).
 */
export function DataSectionView({
  section,
  rows,
  query,
  onQuery,
  onCreate,
  onDetails,
  onEdit,
  onDelete
}) {
  return (
    <section className="panel data-panel">
      {/* Search and Action Toolbar */}
      <div className="data-toolbar">
        <label className="search-box">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder={`Search ${sectionMeta[section].label.toLowerCase()}...`}
          />
        </label>
        <button className="primary-button compact" onClick={onCreate}>
          <Plus size={18} /> New
        </button>
      </div>
      
      {/* Listing Table */}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {tableColumns[section].map((column) => (
                <th key={column}>{titleCase(column)}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={tableColumns[section].length + 1} style={{ textAlign: 'center', color: '#a9a197' }}>
                  No records found.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={Number(row.id)}>
                  {tableColumns[section].map((column) => (
                    <td key={column}>{formatCell(row[column])}</td>
                  ))}
                  <td className="actions">
                    <button onClick={() => onDetails(Number(row.id))}>View</button>
                    <button onClick={() => onEdit(Number(row.id))}>Edit</button>
                    <button className="danger" onClick={() => onDelete(Number(row.id))}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
