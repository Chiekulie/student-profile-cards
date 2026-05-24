# KodeCamp 4.0 —  Student Profile Card App
A React application that displays student profile cards using reusable components.

# Approach
The app is built with props-only data flow 

# The Component Structure
App
├── Header          — displays app title and subtitle
└── StudentList     — receives students array, renders a StudentCard for each
    └── StudentCard — receives individual student props, renders profile UI
        └── Badge   — renders a single skill tag


Each component lives in its own file named after the component.

# Tech Stack

- React 18
- Vite
- CSS custom properties (no CSS framework)
