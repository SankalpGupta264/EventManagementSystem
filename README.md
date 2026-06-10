# Event Management System

<<<<<<< HEAD
React + Vite event operations app with a dark UI and MVC-style folder structure.

## Run

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.
=======
## Overview

The Event Management System is a modern web application developed using Angular that helps organizations efficiently manage events, clients, crew members, event categories, pricing plans, payments, and reports from a single platform.

The application provides a responsive and user-friendly dashboard that enables administrators to monitor event activities, track payments, manage resources, and generate reports. The project follows a modular architecture, making it scalable, maintainable, and ready for backend integration.

---

## Features
>>>>>>> df2e01dea46b1d434a4495503cdb3b66373d9851

### Authentication & Authorization

<<<<<<< HEAD
```bash
npm run build
```

## Login

```text
admin / admin123
manager / manager123
```

## Architecture

```text
src/models       data shapes, seed data, section config
src/controllers  stateful app controller hooks
src/views        presentational React views
src/utils        formatting helpers
```
=======
* Login System
* Route Guards
* Role-Based Navigation
* Logout Functionality

### Dashboard

* Total Events Summary
* Total Clients Summary
* Total Crew Members Summary
* Revenue Overview
* Recent Events Section
* Upcoming Payments Section
* Reports Overview

### Event Management

* Create Event
* View Event Details
* Edit Event
* Delete Event
* Search Events

### Client Management

* Create Client
* View Client Details
* Edit Client
* Delete Client
* Search Clients

### Crew Management

* Create Crew Member
* View Crew Details
* Edit Crew Member
* Delete Crew Member
* Search Crew Members

### Event Type Management

* Create Event Type
* View Event Type Details
* Edit Event Type
* Delete Event Type
* Search Event Types

### Pricing Management

* Create Pricing Plans
* View Pricing Details
* Edit Pricing Plans
* Delete Pricing Plans
* Search Pricing Plans

### Payment Management

* Create Payments
* View Payment Details
* Edit Payments
* Delete Payments
* Search Payments

### Reports

* Reports Dashboard
* Report Listing
* Report Details View
* Search Reports

---

## Technologies Used

### Frontend Framework

* Angular

### UI Library

* Angular Material

### Styling

* SCSS

### Programming Language

* TypeScript

### Routing

* Angular Router

### State Management

* Angular Services

### Authentication

* Route Guards
* Local Storage Authentication

### Responsive Design

* Angular CDK Breakpoint Observer
* CSS Media Queries

---

## Project Structure

```text
src/app
│
├── core
│   ├── models
│   ├── services
│   └── guards
│
├── shared
│   ├── constants
│   ├── material
│   └── components
│
├── layout
│   ├── navbar
│   ├── sidebar
│   └── dashboard-layout
│
├── features
│   ├── auth
│   ├── dashboard
│   ├── events
│   ├── clients
│   ├── crews
│   ├── event-types
│   ├── pricing
│   ├── payments
│   └── reports
│
├── app-routing.module.ts
└── app.module.ts
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/SankalpGupta264/EventManagementSystem.git
```

### Navigate to Project

```bash
cd EventManagementSystem
```

### Install Dependencies

```bash
npm install
```

### Run Application

```bash
ng serve
```

Open browser:

```text
http://localhost:4200
```

---

## Default Login Credentials

### Administrator

```text
Username: admin
Password: admin123
```

### Manager

```text
Username: manager
Password: manager123
```

---

## Angular Material Components Used

* MatToolbar
* MatSidenav
* MatList
* MatIcon
* MatButton
* MatCard
* MatTable
* MatFormField
* MatInput
* MatSelect
* MatDatepicker
* MatSnackBar
* MatDivider
* MatDialog
* MatPaginator

---

## Responsive Features

* Mobile Friendly Layout
* Collapsible Sidebar
* Responsive Dashboard Cards
* Responsive Forms
* Responsive Tables
* Adaptive Navigation Menu

---

## Future Enhancements

* Backend API Integration
* JWT Authentication
* Role-Based Permissions
* Email Notifications
* Event Calendar
* File Uploads
* Report Export (PDF/Excel)
* Real-Time Notifications
* Dashboard Charts & Analytics
* Cloud Deployment

---

## Author

Developed as a full-featured Angular Event Management System project following modern frontend architecture and best practices.
>>>>>>> df2e01dea46b1d434a4495503cdb3b66373d9851
