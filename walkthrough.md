# EventOS Operations Suite - Walkthrough & Technical Guide

Welcome to the **EventOS Management Suite**! This document explains the system's clean architecture, how user authentication and CRUD actions work, and provides visual flow diagrams to explain the system to your mentor and panel.

---

## 1. Project Architecture (Simplified MVC)

The application follows a clean separation of concerns using a **Model-View-Controller (MVC)** design pattern built on React state hooks:

```
                  ┌──────────────────────────────┐
                  │            MODEL             │
                  │   (seedData.js, config.js)   │
                  └──────────────┬───────────────┘
                                 │
                                 ▼
┌────────────────────────────────────────────────────────────────┐
│                          CONTROLLER                            │
│           (useEventManagementController.js State Hook)         │
├────────────────────────────────────────────────────────────────┤
│  • Manages Auth (Login, Register)    • CRUD Actions            │
│  • Persists to localStorage          • Filter & Search state   │
└────────────────────────────────┬───────────────────────────────┘
                                 │
                     Updates     │     Passes state & functions
                     Actions     │     as props
                                 ▼
                  ┌──────────────────────────────┐
                  │            VIEW              │
                  │      (JSX Components)        │
                  └──────────────────────────────┘
```

- **Model**: [seedData.js](file:///C:/Users/abhis/Desktop/EventManagementSystem/src/models/seedData.js) and [appConfig.js](file:///C:/Users/abhis/Desktop/EventManagementSystem/src/models/appConfig.js) act as the database schemas, seed datasets, and layout rules.
- **Controller**: [useEventManagementController.js](file:///C:/Users/abhis/Desktop/EventManagementSystem/src/controllers/useEventManagementController.js) is a custom React hook that encapsulates all stateful operations, login authentication, user creation, database filtering, and CRUD updates. It interfaces with `localStorage` to persist data.
- **Views**: The UI views are pure presentation components that receive state and event handlers as props from the controller.

---

## 2. Component Hierarchy

The page router starts at the top-level [App.jsx](file:///C:/Users/abhis/Desktop/EventManagementSystem/src/App.jsx) and renders views based on the routing state:

```
[App.jsx (Router)]
 ├── [HomeView.jsx] (Landing page with features grid)
 ├── [RegisterView.jsx] (Sign up form with role drop-down)
 ├── [LoginView.jsx] (Sign in credentials form)
 └── [AppLayout.jsx (Admin Console Container)]
      ├── [DashboardView.jsx] (Stats widgets and upcoming events feed)
      ├── [DataSectionView.jsx] (Search toolbar and main records table)
      ├── [DetailsView.jsx] (Card view showing full record columns)
      └── [RecordFormView.jsx] (Dynamic, self-building input form)
```

---

## 3. Core Features Added

1. **JavaScript/JSX Migration**: Removed complex TypeScript compile layers to simplify code maintenance.
2. **Homepage**: Created a responsive marketing landing page with glassmorphism layout, clean icons, and quick-action navigation.
3. **User Registration**: Added a registration form that validates credentials, supports role assignment (Admin or Manager), and saves users in `localStorage` so they can immediately sign in.
4. **Data Persistence**: Configured datasets to save CRUD edits into `localStorage` so changes are preserved when the browser is refreshed.

---

## 4. Visual Flow Diagrams for the Presentation Panel

You can copy and show these interactive diagrams during your presentation:

### Diagram A: Application Routing Flow
This flow diagram explains how a user navigates from the Homepage, signs up, logs in, and enters the dashboard console with role restrictions.

```mermaid
graph TD
    Start([User Opens Web App]) --> Home{Homepage}
    
    Home -- Clicks 'Create Account' --> Register[RegisterView]
    Home -- Clicks 'Launch Console' --> Login[LoginView]
    
    Register -- Submits Form -- Validated & Saved to localStorage --> Login
    Register -- Clicks 'Back to Login' --> Login
    
    Login -- Submits Username & Password --> AuthChecker{Credentials Match?}
    AuthChecker -- No --> LoginError[Show Error & Try Again]
    LoginError --> Login
    
    AuthChecker -- Yes: Role Loaded --> Console[Console Layout Workspace]
    
    Console --> Dashboard[DashboardView]
    Console --> Modules{Active Module}
    
    Modules -- Role is Admin --> AdminModules[Events, Clients, Crews, Event Types, Pricing, Payments, Reports]
    Modules -- Role is Manager --> ManagerModules[Events, Clients, Reports Only]
    
    Console -- Click Logout --> Logout[Clear Session] --> Home
```

### Diagram B: Data & State Flow (CRUD Action)
This diagram illustrates how user actions in the view propagate back to the controller state, update `localStorage`, and dynamically re-render the view components.

```mermaid
sequenceDiagram
    autonumber
    actor User as Operator / Manager
    participant V as View (DataSectionView / RecordFormView)
    participant C as Controller (useEventManagementController.js)
    participant DB as LocalStorage Database

    User->>V: Clicks "New" or "Edit" button
    V->>C: Invokes openCreate() / openEdit(id)
    Note over C: Updates view mode to 'form'
    C-->>V: Re-renders with RecordFormView loaded
    
    User->>V: Types new data and clicks "Save"
    V->>C: Invokes saveRecord(newRowData)
    
    Note over C: 1. Auto-generates ID if new record<br/>2. Modifies active datasets array
    C->>DB: Saves updated datasets to localStorage
    C->>C: Sets view mode to 'list'
    C-->>V: Re-renders with updated DataSectionView table listing
    Note over V: User sees newly added or modified record immediately
```

### Diagram C: Dynamic Form Creation
This diagram details the smart dynamic form renderer that adapts to any database schema dynamically without hardcoding inputs.

```mermaid
graph TD
    FormInit([RecordFormView Mounts]) --> GetSchema[Inspect emptyRecord schema keys for selected section]
    GetSchema --> LoopKeys{Loop through keys}
    
    LoopKeys -- "key === 'status'" --> RenderSelect[Render Status Dropdown options: Paid/Pending/Upcoming]
    LoopKeys -- "value is boolean" --> RenderAvail[Render Availability Dropdown: Available/Unavailable]
    LoopKeys -- "key contains 'date'" --> RenderDate[Render HTML Date picker]
    LoopKeys -- "value is number" --> RenderNumber[Render numeric input]
    LoopKeys -- default --> RenderText[Render standard text input]
    
    RenderSelect --> FormRender
    RenderAvail --> FormRender
    RenderDate --> FormRender
    RenderNumber --> FormRender
    RenderText --> FormRender
    
    FormRender([Form completely generated dynamically])
```
