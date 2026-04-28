# DEVELOPMENT PLAN: Calcu v9

## 1. ARCHITECTURE OVERVIEW

**Components:**
- **Frontend (React 18 + TypeScript 5):**
  - Single-page application (SPA) for a basic calculator
  - Features: numeric buttons (0-9), decimal point, addition (+), subtraction (-), equals (=), clear (C/AC), responsive layout
  - No backend, no authentication, no persistence, no external dependencies
- **Infrastructure:**
  - Dockerized frontend (multi-stage build)
  - Nginx as static file server (optional, for production)
  - Docker Compose for local orchestration
  - Hosting: static hosting (e.g., GitHub Pages, Netlify) — but Docker/Nginx included for enterprise readiness

**Folder Structure:**
```
project-root/
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── Calculator.tsx
│   │   ├── index.tsx
│   │   ├── styles.css
│   │   └── types.ts
│   ├── public/
│   │   └── index.html
│   ├── Dockerfile
│   ├── tsconfig.json
│   └── package.json
├── nginx/
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── run.sh
├── README.md
└── docs/
    └── architecture.md
```

**Models/Types:**
- Calculator state: currentValue, previousValue, operator, displayValue, etc.
- No backend models required

**APIs:**
- None (frontend-only SPA)

**Enterprise Baseline:**
- Healthcheck endpoint (for Docker/Nginx)
- Structured logging (console.log in JSON format for frontend errors)
- Environment variable validation (for Docker builds)
- Responsive design, accessibility (minimum 44x44px buttons)
- Tests: unit tests for calculator logic and UI

---

## 2. ACCEPTANCE CRITERIA

1. The calculator UI displays numeric buttons (0-9), decimal point, addition (+), subtraction (-), equals (=), and clear (C/AC) buttons.
2. Users can perform addition and subtraction of integers and decimals, with correct results shown in the display.
3. The calculator is fully responsive and usable on desktop and mobile, with all buttons at least 44x44px.
4. Pressing 'C' or 'AC' clears the current operation and resets the display.
5. The app loads in under 2 seconds on a 3G connection (Lighthouse test).
6. No errors are shown in the browser console during normal use.
7. The app can be built and served via Docker/Nginx, and is deployable to static hosting.

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)
Every executable item MUST include exactly one line at the end of the item block (after Validation):
**Role:** <role_id> (<category>)

---

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — shared types, interfaces, config, and utilities
**Goal:** Create all shared code and configuration for the frontend calculator SPA. This includes TypeScript types for calculator state, utility functions for calculation logic, and shared constants. All other items will import from these files.
**Files to create:**
- frontend/src/types.ts (create) — TypeScript interfaces/types for calculator state and actions
- frontend/src/utils.ts (create) — Utility functions for calculation logic (add, subtract, input handling, etc.)
- frontend/src/styles.css (create) — Shared CSS for responsive layout and button sizing
**Tests required:**
- frontend/tests/utils.test.ts — Unit tests for calculation logic (add, subtract, input handling)
**Dependencies:** None
**Validation:** `npm run test` in frontend/ passes all tests for utils.ts; types are imported without error in App.tsx and Calculator.tsx
**Role:** role-tl (technical_lead)

---

### ITEM 2: Frontend — Calculator UI and state management
**Goal:** Implement the calculator UI as a React SPA, including all required buttons, display, and state management. Integrate shared types and utilities from Item 1. Ensure responsive design and accessibility. Implement error handling and structured logging for frontend errors.
**Files to create:**
- frontend/src/App.tsx (create) — Root React component, renders Calculator and manages global state
- frontend/src/Calculator.tsx (create) — Calculator UI component, handles button rendering and user interaction
- frontend/src/index.tsx (create) — React entry point, renders App to DOM
- frontend/public/index.html (create) — HTML entry point
**Tests required:**
- frontend/tests/Calculator.test.tsx — UI tests: renders all buttons, performs addition and subtraction, clears display, handles decimals and negatives
**Dependencies:** Item 1
**Validation:** `npm run test` in frontend/ passes all Calculator UI tests; `npm run build` produces a working static site; manual test in browser confirms UI and logic
**Role:** role-fe (frontend_developer)

---

### ITEM 3: Frontend — Dockerization and static serving
**Goal:** Containerize the frontend app for local and production use. Provide a multi-stage Dockerfile for building and serving the static site, and configure Nginx for static file serving. Ensure healthcheck endpoint is available for Docker Compose orchestration.
**Files to create:**
- frontend/Dockerfile (create) — Multi-stage build: build React app, serve with Nginx; EXPOSE 80; healthcheck via Nginx
- nginx/Dockerfile (create) — Nginx image for static serving (if separate from frontend/Dockerfile)
- nginx/nginx.conf (create) — Nginx config for serving static files and healthcheck endpoint
**Tests required:**
- Manual: `docker build` and `docker run` serve the app at http://localhost:8080 (or mapped port); healthcheck endpoint returns 200 OK
**Dependencies:** Item 2
**Validation:** `docker-compose up` brings up the frontend container; app is accessible and healthy at the mapped port
**Role:** role-fe (frontend_developer)

---

### ITEM 4: Infrastructure & Deployment
**Goal:** Provide complete orchestration for local development and production deployment. Includes Docker Compose for all services, environment variable templates, ignore files, startup script, documentation, and architecture diagram.
**Files to create:**
- docker-compose.yml (create) — Orchestrates frontend (and Nginx if separate); healthchecks; maps ports; static site serving
- .env.example (create) — Documents all environment variables (if any)
- .gitignore (create) — Excludes node_modules, dist, .env, build artifacts
- .dockerignore (create) — Excludes node_modules, .git, *.log, dist
- run.sh (create) — Validates Docker, builds images, starts containers, waits for health, prints access URL
- README.md (create) — Setup, build, run, test, deploy instructions
- docs/architecture.md (create) — System diagram and component descriptions
**Dependencies:** All previous items
**Validation:** `./run.sh` completes without errors; app is accessible at http://localhost:8080 (or mapped port); all healthchecks pass; README instructions work end-to-end
**Role:** role-devops (devops_support)

---

**END OF PLAN**