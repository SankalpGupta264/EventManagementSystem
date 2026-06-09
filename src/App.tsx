import { useEventManagementController } from './controllers/useEventManagementController';
import { emptyRecord } from './models/seedData';
import { AppLayout } from './views/AppLayout';
import { DashboardView } from './views/DashboardView';
import { DataSectionView } from './views/DataSectionView';
import { DetailsView } from './views/DetailsView';
import { LoginView } from './views/LoginView';
import { RecordFormView } from './views/RecordFormView';

function App() {
  const controller = useEventManagementController();

  if (!controller.role) {
    return <LoginView onLogin={controller.login} />;
  }

  return (
    <AppLayout
      role={controller.role}
      activeSection={controller.view.section}
      sidebarOpen={controller.sidebarOpen}
      onOpenSection={controller.openSection}
      onLogout={controller.logout}
      onSidebarOpenChange={controller.setSidebarOpen}
    >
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

export default App;
