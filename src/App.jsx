import React, { useState } from 'react';
import { useEventManagementController } from './controllers/useEventManagementController';
import { emptyRecord } from './models/seedData';
import { HomeView } from './views/HomeView';
import { LoginView } from './views/LoginView';
import { RegisterView } from './views/RegisterView';
import { AppLayout } from './views/AppLayout';
import { DashboardView } from './views/DashboardView';
import { DataSectionView } from './views/DataSectionView';
import { DetailsView } from './views/DetailsView';
import { RecordFormView } from './views/RecordFormView';

/**
 * Main App Router component coordinating page switches.
 * Routes:
 * - 'home': A descriptive landing overview page
 * - 'login': Input username & password to access operations console
 * - 'register': Sign up for a Manager or Admin account
 * - 'console': The shell layout displaying the selected admin module (Dashboard, Events, etc.)
 */
function App() {
  const controller = useEventManagementController();
  
  // Decide route based on whether a user session is active
  const [route, setRoute] = useState(() => {
    return controller.role ? 'console' : 'home';
  });

  // Custom Login wrapper
  function handleLogin(username, password) {
    const success = controller.login(username, password);
    if (success) {
      setRoute('console');
    }
    return success;
  }

  // Custom Logout wrapper
  function handleLogout() {
    controller.logout();
    setRoute('home');
  }

  // 1. Landing Homepage Route
  if (route === 'home') {
    return <HomeView onNavigate={setRoute} />;
  }

  // 2. Registration Route
  if (route === 'register') {
    return (
      <RegisterView 
        onRegister={controller.register} 
        onNavigate={setRoute} 
      />
    );
  }

  // 3. Login Route
  if (route === 'login') {
    return (
      <LoginView 
        onLogin={handleLogin} 
        onNavigate={setRoute} 
      />
    );
  }

  // 4. Console Workspace Layout
  if (route === 'console' && controller.role) {
    return (
      <AppLayout
        role={controller.role}
        activeSection={controller.view.section}
        sidebarOpen={controller.sidebarOpen}
        onOpenSection={controller.openSection}
        onLogout={handleLogout}
        onSidebarOpenChange={controller.setSidebarOpen}
      >
        {/* Render View depending on view mode and active section */}
        {controller.view.section === 'dashboard' ? (
          <DashboardView
            events={controller.datasets.events}
            clients={controller.datasets.clients}
            crews={controller.datasets.crews}
            pricing={controller.datasets.pricing}
            payments={controller.datasets.payments}
          />
        ) : controller.view.mode === 'details' && controller.selected ? (
          <DetailsView
            row={controller.selected}
            section={controller.view.section}
            onBack={controller.backToList}
          />
        ) : controller.view.mode === 'form' ? (
          <RecordFormView
            section={controller.view.section}
            seed={controller.selected ?? emptyRecord[controller.view.section]}
            onCancel={controller.backToList}
            onSave={controller.saveRecord}
          />
        ) : (
          <DataSectionView
            section={controller.view.section}
            rows={controller.filteredRows}
            query={controller.query}
            onQuery={controller.setQuery}
            onCreate={controller.openCreate}
            onDetails={controller.openDetails}
            onEdit={controller.openEdit}
            onDelete={controller.deleteRecord}
          />
        )}
      </AppLayout>
    );
  }

  // Fallback if role is lost or direct access is invalid
  return <HomeView onNavigate={setRoute} />;
}

export default App;
