# Sharebook

## ✨ Key Features

- **Secure Authentication Flow**: Full session management using JWT tokens with automatic redirection and route guarding.
- **Optimistic UI Updates**: Instant feedback on post interactions (e.g., liking/unliking). The UI updates immediately and reverts to the previous state automatically in case of server failure.
- **Smart Content Truncation**: An intelligent truncation logic that accounts for both character count and line breaks (enters) to ensure layout integrity.
- **Global State Management**: Centralized React Context for user profiles and real-time statistics, optimized to prevent unnecessary re-renders.
- **Responsive Layout**: Fully adaptive design across mobile, tablet, and desktop, powered by custom breakpoint hooks.

---

## Tech Stack

- **Frontend**: React 18 (Functional Components, Hooks, Context API)
- **Language**: TypeScript (Strict Mode)
- **Routing**: React Router v6 (Nested Routes & Layout Patterns)
- **Styles**: SCSS Modules (BEM-like nesting, Variables, Mixins)
- **HTTP Client**: Axios (Custom Instance & Interceptors)
- **Icons**: Lucide React
- **Date Handling**: date-fns (Relative time formatting)

---

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Configure Environment Variables:**
    Create a `.env` file in the root directory:
    ```env
    VITE_API_BASE_URL=[https://api.sharebook-example.com](https://api.sharebook-example.com)
    ```
3.  **Run in Development mode:**
    ```bash
    npm run dev
    ```

---

## Project Structure

```text
src/
├── assets/             # Static assets (SVG, Icons, Images)
├── components/         # Shared UI components and Page-specific components
├── context/            # AppContext & AppProvider (Global State)
├── hooks/              # Custom Hooks (useBreakpoint, etc.)
├── services/           # Axios instance and API service layers
├── styles/             # Global SCSS variables, mixins, and resets
├── types/              # TypeScript interfaces (Post, User, API errors)
└── App.tsx             # Routing configuration and entry point
```
