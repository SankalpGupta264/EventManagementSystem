import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';

import { DashboardComponent } from './features/dashboard/dashboard.component';
import { EventListComponent } from './features/events/event-list/event-list.component';
import { ClientListComponent } from './features/clients/client-list/client-list.component';
import { CrewListComponent } from './features/crews/crew-list/crew-list.component';
import { EventTypeListComponent } from './features/event-types/event-type-list/event-type-list.component';
import { PriceListComponent } from './features/pricing/price-list/price-list.component';
import { PaymentListComponent } from './features/payments/payment-list/payment-list.component';
// import { ReportDashboardComponent } from './features/reports/report-dashboard/report-dashboard.component';
import { EventFormComponent } from './features/events/event-form/event-form.component';
import { EventDetailsComponent } from './features/events/event-details/event-details.component';
import { ClientFormComponent } from './features/clients/client-form/client-form.component';
import { ClientDetailsComponent } from './features/clients/client-details/client-details.component';
import { EventTypeFormComponent } from './features/event-types/event-type-form/event-type-form.component';
import { EventTypeDetailsComponent } from './features/event-types/event-type-details/event-type-details.component';
import { PriceFormComponent } from './features/pricing/price-form/price-form.component';
import { PriceDetailsComponent } from './features/pricing/price-details/price-details.component';
import { CrewFormComponent } from './features/crews/crew-form/crew-form.component';
import { CrewDetailsComponent } from './features/crews/crew-details/crew-details.component';
import { PaymentFormComponent } from './features/payments/payment-form/payment-form.component';
import { PaymentDetailsComponent } from './features/payments/payment-details/payment-details.component';
import { ReportListComponent } from './features/reports/report-list/report-list.component';
import { ReportDetailsComponent } from './features/reports/report-details/report-details.component';
import { LoginComponent } from './features/auth/login/login.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      { path: 'dashboard', component: DashboardComponent },
      { path: 'events', component: EventListComponent },
      { path: 'events/create', component: EventFormComponent },
      { path: 'events/edit/:id', component: EventFormComponent },
      { path: 'events/details/:id', component: EventDetailsComponent },
      { path: 'clients', component: ClientListComponent },
      { path: 'clients/create', component: ClientFormComponent },
      { path: 'clients/edit/:id', component: ClientFormComponent },
      { path: 'clients/details/:id', component: ClientDetailsComponent },
      { path: 'crews', component: CrewListComponent },
      { path: 'crews/create', component: CrewFormComponent },
      { path: 'crews/edit/:id', component: CrewFormComponent },
      { path: 'crews/details/:id', component: CrewDetailsComponent },
      { path: 'event-types', component: EventTypeListComponent },
      { path: 'event-types/create', component: EventTypeFormComponent },
      { path: 'event-types/edit/:id', component: EventTypeFormComponent },
      { path: 'event-types/details/:id', component: EventTypeDetailsComponent },
      { path: 'pricing', component: PriceListComponent },
      { path: 'pricing/create', component: PriceFormComponent },
      { path: 'pricing/edit/:id', component: PriceFormComponent },
      { path: 'pricing/details/:id', component: PriceDetailsComponent },
      { path: 'payments', component: PaymentListComponent },
      { path: 'payments/create', component: PaymentFormComponent },
      { path: 'payments/edit/:id', component: PaymentFormComponent },
      { path: 'payments/details/:id', component: PaymentDetailsComponent },
      // { path: 'reports', component: ReportDashboardComponent },
      { path: 'reports', component: ReportListComponent },
      { path: 'reports/details/:id', component: ReportDetailsComponent },
      {
        path: '**',
        redirectTo: 'login'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
