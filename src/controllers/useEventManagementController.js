import { useMemo, useState } from "react";
import { initialDatasets } from "../models/seedData";

/**
 * Custom hook managing the application state, user roles, routing views,
 * search filtering, and CRUD operations for the Event Management System.
 */
export function useEventManagementController() {
  // 1. User Authentication States
  const [role, setRole] = useState(() => localStorage.getItem("role"));
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [];
  });

  // 2. View and Interface Navigation States
  const [view, setView] = useState({ section: "dashboard", mode: "list" });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");

  // 3. Database Datasets (saved to localStorage for persistence)
  const [datasets, setDatasets] = useState(() => {
    const saved = localStorage.getItem("datasets");
    return saved ? JSON.parse(saved) : cloneDatasets(initialDatasets);
  });

  // Derived Values: Active Rows for the current section and the selected row (for Details or Form view)
  const activeRows = datasets[view.section] ?? [];
  const selected = activeRows.find((row) => row.id === view.selectedId);

  // Search filter: Performs case-insensitive search across all fields of the rows
  const filteredRows = useMemo(() => {
    const needle = query.toLowerCase();
    return activeRows.filter((row) =>
      Object.values(row).join(" ").toLowerCase().includes(needle),
    );
  }, [activeRows, query]);

  /**
   * Log in a user using default built-in credentials or custom registered accounts.
   */
  function login(username, password) {
    let nextRole = null;

    // Check built-in administrative credentials
    if (username === "admin" && password === "admin123") {
      nextRole = "admin";
    } else if (username === "manager" && password === "manager123") {
      nextRole = "manager";
    } else {
      // Check registered users list in localStorage
      const foundUser = users.find(
        (u) => u.username === username && u.password === password,
      );
      if (foundUser) {
        nextRole = foundUser.role;
      }
    }

    if (!nextRole) return false;

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", nextRole);
    setRole(nextRole);
    setView({ section: "dashboard", mode: "list" });
    return true;
  }

  /**
   * Register a new user account with a specified username, password, and role.
   */
  function register(username, password, selectedRole) {
    // Prevent duplicate registration
    const usernameLower = username.toLowerCase();
    if (
      usernameLower === "admin" ||
      usernameLower === "manager" ||
      users.some((u) => u.username.toLowerCase() === usernameLower)
    ) {
      return { success: false, message: "Username is already taken" };
    }

    const newUser = { username, password, role: selectedRole };
    const updatedUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    return { success: true };
  }

  /**
   * Log out of the current session and clear auth items from localStorage.
   */
  function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    setRole(null);
    setQuery("");
    setView({ section: "dashboard", mode: "list" });
  }

  // Navigation handlers
  function openSection(section) {
    setView({ section, mode: "list" });
    setQuery("");
    setSidebarOpen(false);
  }

  function openDetails(id) {
    setView({ section: view.section, mode: "details", selectedId: id });
  }

  function openCreate() {
    setView({ section: view.section, mode: "form" });
  }

  function openEdit(id) {
    setView({ section: view.section, mode: "form", selectedId: id });
  }

  function backToList() {
    setView({ section: view.section, mode: "list" });
  }

  /**
   * Add or Edit a record in the database for the active section.
   */
  function saveRecord(record) {
    const rows = datasets[view.section];
    // Auto-generate numeric ID if it is a new record
    const nextId =
      view.selectedId ?? Math.max(0, ...rows.map((row) => Number(row.id))) + 1;
    const payload = { ...record, id: nextId };

    const updatedRows = view.selectedId
      ? rows.map((row) => (row.id === view.selectedId ? payload : row))
      : [...rows, payload];

    updateSectionRows(view.section, updatedRows);
    setView({ section: view.section, mode: "list" });
  }

  /**
   * Delete a record from the active section.
   */
  function deleteRecord(id) {
    const updatedRows = activeRows.filter((row) => row.id !== id);
    updateSectionRows(view.section, updatedRows);
  }

  // Updates the dataset in React state and pushes updates to localStorage
  function updateSectionRows(section, rows) {
    const nextDatasets = {
      ...datasets,
      [section]: rows,
    };
    setDatasets(nextDatasets);
    localStorage.setItem("datasets", JSON.stringify(nextDatasets));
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
    register,
    logout,
    openSection,
    openDetails,
    openCreate,
    openEdit,
    backToList,
    saveRecord,
    deleteRecord,
    setQuery,
    setSidebarOpen,
  };
}

// Deep clone utility for initializing database state
function cloneDatasets(datasets) {
  return Object.fromEntries(
    Object.entries(datasets).map(([section, rows]) => [
      section,
      rows.map((row) => ({ ...row })),
    ]),
  );
}
