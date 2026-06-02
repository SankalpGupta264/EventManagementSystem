import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { EventListComponent } from './features/events/event-list/event-list.component';
import { ClientListComponent } from './features/clients/client-list/client-list.component';
import { CrewListComponent } from './features/crews/crew-list/crew-list.component';
import { EventTypeListComponent } from './features/event-types/event-type-list/event-type-list.component';
import { PriceListComponent } from './features/pricing/price-list/price-list.component';
import { PaymentListComponent } from './features/payments/payment-list/payment-list.component';
import { ReportDashboardComponent } from './features/reports/report-dashboard/report-dashboard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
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
import { MaterialModule } from './shared/material/material.module';
import { LoginComponent } from './features/auth/login/login.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    SidebarComponent,
    DashboardLayoutComponent,
    DashboardComponent,
    EventListComponent,
    ClientListComponent,
    CrewListComponent,
    EventTypeListComponent,
    PriceListComponent,
    PaymentListComponent,
    ReportDashboardComponent,
    EventFormComponent,
    EventDetailsComponent,
    ClientFormComponent,
    ClientDetailsComponent,
    EventTypeFormComponent,
    EventTypeDetailsComponent,
    PriceFormComponent,
    PriceDetailsComponent,
    CrewFormComponent,
    CrewDetailsComponent,
    PaymentFormComponent,
    PaymentDetailsComponent,
    ReportListComponent,
    ReportDetailsComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
