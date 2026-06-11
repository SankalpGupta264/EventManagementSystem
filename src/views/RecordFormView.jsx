import React, { useState } from "react";
import { sectionMeta } from "../models/appConfig";
import { emptyRecord, statusOptions } from "../models/seedData";
import { titleCase } from "../utils/formatters";

/**
 * Dynamic form view that inspects the keys in emptyRecord[section]
 * to automatically render correct inputs (text, number, date, status select, or availability select).
 */
export function RecordFormView({ section, seed, onCancel, onSave }) {
  const [record, setRecord] = useState({ ...seed });
  // The structure of the form is derived from keys in the empty model definition
  const keys = Object.keys(emptyRecord[section]);

  function update(key, value) {
    setRecord((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(record);
  }

  return (
    <section className="panel form-panel">
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {keys.map((key) => (
            <label key={key}>
              {titleCase(key)}

              {/* Render Status Dropdown */}
              {key === "status" ? (
                <select
                  value={String(record[key])}
                  onChange={(event) => update(key, event.target.value)}
                >
                  {statusOptions.concat(["Paid", "Pending"]).map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : /* Render Boolean Availability Dropdown */
              typeof emptyRecord[section][key] === "boolean" ? (
                <select
                  value={String(record[key])}
                  onChange={(event) =>
                    update(key, event.target.value === "true")
                  }
                >
                  <option value="true">Available</option>
                  <option value="false">Unavailable</option>
                </select>
              ) : (
                /* Render Default Input Fields (Date, Number, Text) */
                <input
                  required
                  type={
                    key.toLowerCase().includes("date")
                      ? "date"
                      : typeof emptyRecord[section][key] === "number"
                        ? "number"
                        : "text"
                  }
                  value={String(record[key] ?? "")}
                  onChange={(event) =>
                    update(
                      key,
                      typeof emptyRecord[section][key] === "number"
                        ? Number(event.target.value)
                        : event.target.value,
                    )
                  }
                />
              )}
            </label>
          ))}
        </div>
        <div className="form-actions" style={{ marginTop: "2rem" }}>
          <button type="button" className="ghost-button" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="primary-button">
            Save {sectionMeta[section].label}
          </button>
        </div>
      </form>
    </section>
  );
}
