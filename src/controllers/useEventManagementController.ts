import { useMemo, useState } from 'react';
import { initialDatasets } from '../models/seedData';
import { DatasetMap, Entity, Role, Section, ViewState } from '../models/types';

export function useEventManagementController() {
  const [role, setRole] = useState<Role | null>(() => localStorage.getItem('role') as Role | null);
  const [view, setView] = useState<ViewState>({ section: 'dashboard', mode: 'list' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [datasets, setDatasets] = useState<DatasetMap>(() => cloneDatasets(initialDatasets));

  const activeRows = datasets[view.section] ?? [];
  const selected = activeRows.find((row) => row.id === view.selectedId);

  const filteredRows = useMemo(() => {
    const needle = query.toLowerCase();
    return activeRows.filter((row) => Object.values(row).join(' ').toLowerCase().includes(needle));
  }, [activeRows, query]);

  function login(username: string, password: string) {
    const nextRole =
      username === 'admin' && password === 'admin123'
        ? 'admin'
        : username === 'manager' && password === 'manager123'
          ? 'manager'
          : null;

    if (!nextRole) return false;

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('role', nextRole);
    setRole(nextRole);
    setView({ section: 'dashboard', mode: 'list' });
    return true;
  }

  function logout() {
    localStorage.clear();
    setRole(null);
    setQuery('');
    setView({ section: 'dashboard', mode: 'list' });
  }

  function openSection(section: Section) {
    setView({ section, mode: 'list' });
    setQuery('');
    setSidebarOpen(false);
  }

  function openDetails(id: number) {
    setView({ section: view.section, mode: 'details', selectedId: id });
  }

  function openCreate() {
    setView({ section: view.section, mode: 'form' });
  }

  function openEdit(id: number) {
    setView({ section: view.section, mode: 'form', selectedId: id });
  }

  function backToList() {
    setView({ section: view.section, mode: 'list' });
  }

  function saveRecord(record: Entity) {
    const rows = datasets[view.section];
    const nextId = view.selectedId ?? Math.max(0, ...rows.map((row) => Number(row.id))) + 1;
    const payload = { ...record, id: nextId };

    updateSectionRows(
      view.section,
      view.selectedId
        ? rows.map((row) => (row.id === view.selectedId ? payload : row))
        : [...rows, payload]
    );

    setView({ section: view.section, mode: 'list' });
  }

  function deleteRecord(id: number) {
    updateSectionRows(view.section, activeRows.filter((row) => row.id !== id));
  }

  function updateSectionRows(section: Section, rows: Entity[]) {
    setDatasets((current) => ({
      ...current,
      [section]: rows
    }));
  }

  return {
    role,
    view,
    sidebarOpen,
    query,
    datasets,
    activeRows,
    filteredRows,
    selected,
    login,
    logout,
    openSection,
    openDetails,
    openCreate,
    openEdit,
    backToList,
    saveRecord,
    deleteRecord,
    setQuery,
    setSidebarOpen
  };
}

function cloneDatasets(datasets: DatasetMap): DatasetMap {
  return Object.fromEntries(
    Object.entries(datasets).map(([section, rows]) => [section, rows.map((row) => ({ ...row }))])
  ) as DatasetMap;
}
