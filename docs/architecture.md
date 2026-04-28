# Architecture - Calcu v9

## System Overview

Calcu v9 is a basic calculator Single Page Application (SPA) with a React frontend and optional Docker/Nginx infrastructure for deployment.

## Components

### Frontend (React SPA)

- **Technology**: React 18 + TypeScript 5 + Vite
- **Purpose**: Calculator UI with state management via useReducer
- **Entry Point**: `frontend/index.html` → `frontend/src/main.tsx` → `frontend/src/App.tsx`

### Infrastructure

- **Docker**: Containerizes the frontend for consistent deployment
- **Nginx**: Serves static files in production, provides healthcheck endpoint
- **Docker Compose**: Orchestrates services with healthchecks

## Data Flow

```
User Input → Calculator.tsx → useReducer → utils.ts → State Update → UI Render
```

## Calculator State Machine

```
States: initial → digit → operator → equals → result
                      ↓
                   (clear) → initial
```

## Calculator Logic (utils.ts)

- `handleDigit()`: Appends digit to current value
- `handleOperator()`: Stores operator and previous value
- `handleEquals()`: Computes result
- `handleDecimal()`: Adds decimal point
- `handleClear()`: Resets to initial state

## Deployment Options

1. **Static Hosting** (GitHub Pages, Netlify): Build with `npm run build`
2. **Docker**: Use `docker-compose up`
3. **Local Dev**: Use `npm run dev`

## Healthcheck

Nginx exposes `/health` endpoint returning 200 OK for container orchestration.