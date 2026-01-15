# Notes SPA – Vanilla TypeScript

* * *

## 1\. Overview

This project is a **Single Page Application (SPA)** for managing notes, built using **vanilla TypeScript** and the **Vite** build tool.

Users can create notes, view a list of notes, search notes, star important notes, and sort them — all without any full page reload.  
The application demonstrates how core SPA concepts can be implemented **without using frameworks** like React or Vue.

* * *

## 2\. Why This Project Was Built

The purpose of this project is to understand and apply **frontend fundamentals** by building a real-world application from scratch.

Instead of relying on frameworks, the project focuses on:

*   Manual state management
    
*   Client-side routing
    
*   Component-based architecture using plain TypeScript
    
*   DOM manipulation
    
*   Clean UI and user experience
    

This helps build a strong foundation for understanding how modern frameworks work internally.

* * *

## 3\. Concepts Covered

This project covers the following important frontend concepts:

*   Single Page Application (SPA) architecture
    
*   Client-side routing using `history.pushState`
    
*   Component-based UI design
    
*   Props and state handling without frameworks
    
*   Event-driven updates
    
*   In-memory state management
    
*   TypeScript type safety and `type` imports
    
*   DOM manipulation using TypeScript
    
*   Basic UI/UX design principles
    
*   Vite development and build process
    

* * *

## 4\. Features Implemented

### Core Features

*   View all notes on the Home page
    
*   Create a new note with title and content
    
*   Prevent creation of empty notes
    
*   View note details by expanding a note card
    
*   Navigate between pages without page reload
    

### Additional Enhancements

*   Star / unstar important notes
    
*   Filter notes to show only starred notes
    
*   Search notes by title
    
*   Sort notes by newest or oldest
    
*   Active navigation state (current page highlighted)
    
*   Clean and modern UI with responsive layout
    

These enhancements go beyond the basic assignment requirements.

* * *

## 5\. Live

Link : https://notes-xi-henna.vercel.app/

* * *

## 6\. How the Application Flow Works (Step-by-Step)

### 6.1 Application Startup

*   `main.ts` initializes the navbar and application layout.
    
*   The router is called to render the correct view based on the current URL.
    

### 6.2 Routing

*   Navigation uses `history.pushState()` to update the URL.
    
*   The `router()` function reads `location.pathname` and renders:
    
    *   Home view (`/`) → Note list
        
    *   Create view (`/create`) → Create note form
        
*   No full page reload occurs.
    

### 6.3 Creating a Note

*   User navigates to the Create page.
    
*   Title and content are stored in component state.
    
*   On clicking **Save Note**:
    
    *   Validation is performed
        
    *   Note is added to the in-memory store
        
    *   URL is changed to `/`
        
    *   Router is re-run to display updated notes
        

### 6.4 Viewing Notes

*   Notes are displayed as cards on the Home page.
    
*   Clicking a note toggles its content visibility.
    
*   Each note shows title, timestamp, and star option.
    

### 6.5 Filtering, Searching, and Sorting

*   Starred filter toggles starred-only view.
    
*   Search filters notes by title.
    
*   Sort toggle switches between newest and oldest notes.
    
*   Filters trigger a re-render without affecting routing.
    

* * *

## 7\. State Management Approach

*   Notes are stored in an in-memory array.
    
*   UI state such as search query, starred filter, and sort order is maintained in `main.ts`.
    
*   Components react to state changes using custom events and direct re-rendering.
    

This approach keeps the logic simple and framework-free.

* * *

## 8\. Build & Development Tooling

*   **Vite** is used for development and bundling.
    
*   TypeScript is compiled to JavaScript.
    
*   Hot Module Reloading (HMR) is available during development.
    
*   Production builds can be generated using Vite build commands.
    

* * *

## 9\. Learning Outcome

Through this project, the following skills were strengthened:

*   Understanding SPA behavior at a low level
    
*   Writing scalable TypeScript without frameworks
    
*   Handling routing and UI updates manually
    
*   Designing reusable components
    
*   Building clean, user-friendly interfaces
