import React from "react";
import { LogOut, Menu, ShieldCheck, Sparkles } from "lucide-react";
import { menuByRole, sectionMeta } from "../models/appConfig";
import { sectionIcons } from "./sectionIcons";

/**
 * Shell layout with a sidebar (responsive with mobile scrim) and workspace topbar.
 */
export function AppLayout({
  role,
  activeSection,
  sidebarOpen,
  children,
  onOpenSection,
  onLogout,
  onSidebarOpenChange,
}) {
  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">
            <Sparkles size={21} />
          </span>
          <div>
            <strong>EventOS</strong>
            <small>Management Suite</small>
          </div>
        </div>
        <nav>
          {menuByRole[role].map((section) => (
            <button
              key={section}
              className={activeSection === section ? "active" : ""}
              onClick={() => onOpenSection(section)}
            >
              {sectionIcons[section]}
              <span>{sectionMeta[section].label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <button
            className="icon-button mobile-only"
            onClick={() => onSidebarOpenChange(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div>
            <p>{sectionMeta[activeSection].description}</p>
            <h1>{sectionMeta[activeSection].label}</h1>
          </div>
          <div className="topbar-actions">
            <span className="role-pill">
              <ShieldCheck size={15} /> {role}
            </span>
            <button
              className="icon-button"
              onClick={onLogout}
              aria-label="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>

        {sidebarOpen && (
          <button
            className="scrim"
            onClick={() => onSidebarOpenChange(false)}
            aria-label="Close menu"
          />
        )}
        {children}
      </main>
    </div>
  );
}
