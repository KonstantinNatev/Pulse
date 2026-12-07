# Pulse

## Course Technologies (CSCB845)

| Technology | Course topic | Where it is used |
| --- | --- | --- |
| **PWA** (Web App Manifest + Service Worker) | Web applications | Installing on the device, offline mode with cached data, new version notification – see [Progressive Web App](#progressive-web-app-pwa) |
| **CSS Grid** | Selected web technologies | Page layout, feed, profile card and the profile edit form – see [CSS Grid Layout](#css-grid-layout) |

---

## Key Features

- **Secure Authentication Flow**: Full session management using JWT tokens with automatic redirection and route guarding.
- **Optimistic UI Updates**: Instant feedback on post interactions (e.g., liking/unliking). The UI updates immediately and reverts to the previous state automatically in case of server failure.
- **Smart Content Truncation**: An intelligent truncation logic that accounts for both character count and line breaks (enters) to ensure layout integrity.
- **Global State Management**: Centralized React Context for user profiles and real-time statistics, optimized to prevent unnecessary re-renders.
- **Responsive Layout**: Fully adaptive design across mobile, tablet, and desktop, powered by custom breakpoint hooks.
- **Progressive Web App (PWA)**: Installable on desktop and mobile, works offline with cached content, and notifies the user when a new version is available.
- **Demo Mode**: Runs without a backend: an in-browser mock API answers all requests and keeps the data in `localStorage`.

---

## Tech Stack

- **Frontend**: React 19 (Functional Components, Hooks, Context API)
- **Language**: TypeScript (Strict Mode)
- **Routing**: React Router v7 (Nested Routes & Layout Patterns)
- **Styles**: SCSS Modules (BEM-like nesting, Variables, Mixins)
- **HTTP Client**: Axios (Custom Instance & Interceptors)
- **Icons**: Lucide React
- **Date Handling**: date-fns (Relative time formatting)
- **PWA**: vite-plugin-pwa + Workbox (Service Worker, Web App Manifest, runtime caching)

---

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Backend – not required:**
    Without a `.env` file the app starts in **demo mode** and needs no server
    (see [Demo Mode](#demo-mode-mock-backend)).

    Demo login: `maria.petrova@example.com` / `Pulse2026!`

    To use the real backend instead, start it and create a `.env` file in the root directory:
    ```env
    VITE_API_BASE_URL=http://localhost:3000
    ```
3.  **Run in Development mode:**
    ```bash
    npm run dev
    ```

4.  **Build and preview the production version** (the most realistic way to test the PWA):
    ```bash
    npm run build
    npm run preview
    ```

---

## Demo Mode (Mock Backend)

The app can run with **no backend at all**. In demo mode every API request is answered inside the
browser by a mock backend, so cloning the repository and running `npm install && npm run dev` is enough.

### When it is used

| `.env` | Mode |
| --- | --- |
| no `.env` / no `VITE_API_BASE_URL` | **Demo mode** (mock backend) |
| `VITE_API_BASE_URL=http://localhost:3000` | Real backend |
| `VITE_USE_MOCK=true` (with or without a URL) | **Demo mode**, forced |

The browser console shows `[Pulse] Demo mode: ...` when the mock backend is active.

### Demo accounts

All demo accounts use the password `Pulse2026!`:

- `maria.petrova@example.com`
- `alex.dimitrov@example.com`
- `elena.georgieva@example.com`
- `nikolay.ivanov@example.com`
- `sofia.koleva@example.com`

New accounts can also be registered. Everything works as with the real backend:
login, registration, feed with pagination, new posts, likes, profile editing with avatar upload, password change.

### How it works

- [`src/services/api.ts`](src/services/api.ts) gives the Axios instance a custom **adapter**
  ([`src/mock/mockAdapter.ts`](src/mock/mockAdapter.ts)). Requests never reach the network; the adapter
  answers them with the same status codes, messages and JSON shapes as the real API.
  Components and services are the same in both modes.
- The data lives in the browser's **`localStorage`** under the key `pulse-mock-db`. On first start it is
  filled with the same demo users, posts and likes as the backend seed script ([`src/mock/seed.ts`](src/mock/seed.ts)).
- Changes persist: new posts, likes, registered users and uploaded avatars are still there after a reload,
  after stopping `npm run dev` or restarting the browser. Avatars are scaled down to 256px and stored as data URLs.
- The mock code is loaded lazily as a separate chunk, so it is not downloaded when a real backend is used.

### Differences from the real backend

| | Real backend | Demo mode |
| --- | --- | --- |
| Data storage | SQLite database on the server | `localStorage` in the browser |
| Uploaded avatars | Files in `uploads/avatars` | Data URLs in `localStorage` |
| Who sees the data | Everyone using the server | Only this browser profile (another browser or incognito starts fresh) |
| Passwords | Hashed with bcrypt | Plain text (demo data only) |
| Token | Signed JWT | `mock-token-<userId>` |
| Storage limit | Disk size | About 5 MB per site |

**View the data:** DevTools → Application → Local Storage → `pulse-mock-db`.

**Reset the demo data:** run `localStorage.removeItem('pulse-mock-db')` in the browser console and reload
(or clear the site data). The demo users and posts are created again.

---

## Progressive Web App (PWA)

Pulse is a Progressive Web App built with [vite-plugin-pwa](https://vite-pwa-org.netlify.app/), which generates the **Service Worker** (via Google Workbox) and the **Web App Manifest** at build time. The configuration lives in [`vite.config.ts`](vite.config.ts).

### What it provides

| Feature | How it works |
| --- | --- |
| **Installable app** | The Web App Manifest (name, icons, theme color `#4f46e5`, `display: standalone`) lets users install Pulse on desktop or phone and open it in its own window. In Chrome/Edge an **Install app** item appears in the user menu ([`useInstallPrompt`](src/hooks/useInstallPrompt.ts)). On iOS use *Share → Add to Home Screen*. |
| **Offline app shell** | All built JS, CSS, HTML and icons are precached, so the interface loads without a network. Client-side routes (`/feed`, `/login`, ...) fall back to `index.html`. |
| **Offline data** | `GET` requests to `/api/posts` and `/api/users` use a *Network First* strategy: fresh data when online, the last successful response when offline (5 s network timeout, 24 h max age). Writes (login, new post, like) are never cached. |
| **Offline indicator** | A banner under the header tells the user they are offline and seeing cached content ([`useOnlineStatus`](src/hooks/useOnlineStatus.ts)). |
| **Update prompt** | When a new version is deployed, a toast offers **Update** / **Later** instead of silently reloading ([`PWAPrompt`](src/components/PWAPrompt/PWAPrompt.tsx)). |
| **Privacy on logout** | The cached API responses are deleted on logout, so another person on the same device cannot see them offline. |

### Caching strategies

| Resource | Strategy | Cache name |
| --- | --- | --- |
| App shell (JS, CSS, HTML, icons) | Precache | `workbox-precache` |
| Google Fonts stylesheet | Stale While Revalidate | `google-fonts-stylesheets` |
| Google Fonts files | Cache First (1 year) | `google-fonts-webfonts` |
| API reads (`/api/posts`, `/api/users`) | Network First (24 h) | `api-cache` |
| Images (avatars) | Cache First (30 days) | `images` |

### Icons

All icons are generated from a single source, [`public/pwa-icon.svg`](public/pwa-icon.svg), with `@vite-pwa/assets-generator` (config in [`pwa-assets.config.ts`](pwa-assets.config.ts)):

```bash
npm run generate-pwa-assets
```

### How to test

1. `npm run build && npm run preview` and open the printed URL in Chrome.
2. **DevTools → Application → Manifest**: the manifest and icons are listed without errors.
3. **DevTools → Application → Service Workers**: `sw.js` is *activated and running*.
4. **DevTools → Network → Offline**, then reload: the app still loads, shows the offline banner and the last loaded feed.
5. Click the install icon in the address bar (or **Install app** in the user menu) to install it.
6. **DevTools → Lighthouse**: run an audit to check the installability and best practices.

---

## CSS Grid Layout

The main layouts are built with **CSS Grid** and named areas (`grid-template-areas`). This way the mobile and desktop arrangement changes only in CSS, with no changes to the HTML.

| Component | File | What Grid solves |
| --- | --- | --- |
| **Page frame** | [`Layout.module.scss`](src/components/Layout/Layout.module.scss) | Rows `header / banner / main / footer` (`auto auto 1fr auto`): the footer always stays at the bottom, and the offline banner takes a row only when it is shown. On mobile the header uses columns `1fr auto 1fr` and the logo is centered by the grid (before: `position: absolute` + `transform`). |
| **Feed + side column** | [`Feed.module.scss`](src/components/Feed/Feed.module.scss) | Columns `216px minmax(0, 600px)` with areas `profile feed`, centered together. On mobile only the `feed` area remains. The feed column is a nested grid `create / posts / more` with a `1fr` row, so the "Load more" button stays at the bottom without `margin: auto`. |
| **Profile card** | [`ProfileCard.module.scss`](src/components/ProfileCard/ProfileCard.module.scss) | Areas `info edit / stats stats`: the edit button has its own column (before it was absolutely positioned and long names went under it), and the stats are in two equal columns. |
| **Profile editing** | [`EditProfileModal.module.scss`](src/components/EditProfileModal/EditProfileModal.module.scss) | Desktop: avatar + a 2-column grid for first/last name, while "Position" and "Company" span the full row (`grid-column: 1 / -1`). Mobile: all fields are in a shared `max-content 1fr` grid with `display: contents`, so the labels align automatically (before: fixed width `85px`). |

**How to check:** DevTools → Elements → the `grid` badge next to the element shows the grid lines and area names. Resizing the window below 780px shows the mobile layout.

---

## Project Structure

```text
src/
├── assets/             # Static assets (SVG, Icons, Images)
├── components/         # Shared UI components and Page-specific components
│   └── PWAPrompt/      # Service worker registration + update / offline-ready toast
├── context/            # AppContext & AppProvider (Global State)
├── hooks/              # Custom Hooks (useBreakpoint, useOnlineStatus, useInstallPrompt)
├── mock/               # In-browser mock backend for demo mode (Axios adapter + seed data)
├── services/           # Axios instance and API service layers
├── styles/             # Global SCSS variables, mixins, and resets
├── types/              # TypeScript interfaces (Post, User, API errors)
└── App.tsx             # Routing configuration and entry point
```
