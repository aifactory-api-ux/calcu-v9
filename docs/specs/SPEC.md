# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Node.js v20.x
  - Express v4.18.x
  - TypeScript v5.x
  - PostgreSQL v15.x
  - Redis v7.x
- **Frontend**
  - React v18.x
  - TypeScript v5.x
- **Infrastructure**
  - Docker v24.x
  - docker-compose v2.x
  - Nginx v1.25.x

## 2. DATA CONTRACTS

### TypeScript Interfaces (Frontend & Backend Shared)

```typescript
// Calculation request payload
export interface CalculationRequest {
  operation: 'add' | 'subtract';
  operand1: number;
  operand2: number;
}

// Calculation response payload
export interface CalculationResponse {
  result: number;
}

// Auth request payload
export interface AuthRequest {
  username: string;
  password: string;
}

// Auth response payload
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // seconds
}

// Calculation record (for DB storage)
export interface CalculationRecord {
  id: string; // UUID
  userId: string;
  operation: 'add' | 'subtract';
  operand1: number;
  operand2: number;
  result: number;
  createdAt: string; // ISO 8601
}
```

### PostgreSQL Table Schemas

#### users

| Column     | Type    | Constraints         |
|------------|---------|--------------------|
| id         | UUID    | PRIMARY KEY        |
| username   | TEXT    | UNIQUE, NOT NULL   |
| password   | TEXT    | NOT NULL           |
| created_at | TIMESTAMPTZ | DEFAULT now()  |

#### calculations

| Column     | Type    | Constraints         |
|------------|---------|--------------------|
| id         | UUID    | PRIMARY KEY        |
| user_id    | UUID    | REFERENCES users(id)|
| operation  | TEXT    | CHECK ('add' or 'subtract') |
| operand1   | DOUBLE PRECISION | NOT NULL  |
| operand2   | DOUBLE PRECISION | NOT NULL  |
| result     | DOUBLE PRECISION | NOT NULL  |
| created_at | TIMESTAMPTZ | DEFAULT now()  |

## 3. API ENDPOINTS

### Auth Service

#### POST /api/auth/login

- **Request Body:** `AuthRequest`
- **Response:** `AuthResponse`
- **Description:** Authenticate user and return JWT tokens.

#### POST /api/auth/refresh

- **Request Body:**
  ```json
  {
    "refreshToken": "string"
  }
  ```
- **Response:**
  ```json
  {
    "accessToken": "string",
    "expiresIn": 3600
  }
  ```
- **Description:** Refresh access token using a valid refresh token.

### Calculator Service

#### POST /api/calculate

- **Headers:** `Authorization: Bearer <accessToken>`
- **Request Body:** `CalculationRequest`
- **Response:** `CalculationResponse`
- **Description:** Perform addition or subtraction and store the calculation.

#### GET /api/calculations

- **Headers:** `Authorization: Bearer <accessToken>`
- **Response:** `CalculationRecord[]`
- **Description:** Retrieve all calculations for the authenticated user.

## 4. FILE STRUCTURE

```
.
├── docker-compose.yml                # Orchestrates all services (backend, frontend, db, redis, nginx)
├── .env.example                     # Template for environment variables
├── .gitignore                       # Git ignore rules
├── README.md                        # Project documentation
├── start.sh                         # Root startup script
├── backend/
│   ├── auth-service/
│   │   ├── Dockerfile               # Auth service Dockerfile (EXPOSE 8001)
│   │   ├── src/
│   │   │   ├── index.ts             # Express entry point
│   │   │   ├── routes/
│   │   │   │   └── auth.ts          # Auth endpoints
│   │   │   ├── controllers/
│   │   │   │   └── authController.ts# Auth logic
│   │   │   ├── services/
│   │   │   │   └── userService.ts   # User DB logic
│   │   │   ├── middleware/
│   │   │   │   └── validateToken.ts # JWT validation
│   │   │   ├── models/
│   │   │   │   └── user.ts          # User model
│   │   │   └── utils/
│   │   │       └── jwt.ts           # JWT helpers
│   │   └── tsconfig.json            # TypeScript config
│   ├── calculator-service/
│   │   ├── Dockerfile               # Calculator service Dockerfile (EXPOSE 8002)
│   │   ├── src/
│   │   │   ├── index.ts             # Express entry point
│   │   │   ├── routes/
│   │   │   │   └── calculate.ts     # Calculation endpoints
│   │   │   ├── controllers/
│   │   │   │   └── calculateController.ts # Calculation logic
│   │   │   ├── services/
│   │   │   │   └── calculationService.ts  # Calculation DB logic
│   │   │   ├── middleware/
│   │   │   │   └── requireAuth.ts   # Auth middleware
│   │   │   ├── models/
│   │   │   │   └── calculation.ts   # Calculation model
│   │   │   └── utils/
│   │   │       └── validator.ts     # Input validation
│   │   └── tsconfig.json            # TypeScript config
│   ├── shared/
│   │   ├── types/
│   │   │   └── contracts.ts         # Shared TypeScript interfaces
│   │   └── db/
│   │       └── pool.ts              # PostgreSQL pool config
│   └── package.json                 # Backend dependencies
├── frontend/
│   ├── Dockerfile                   # Frontend Dockerfile
│   ├── public/
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── main.tsx                 # React entry point
│   │   ├── App.tsx                  # Root component
│   │   ├── api/
│   │   │   └── client.ts            # API client
│   │   ├── hooks/
│   │   │   ├── useAuth.ts           # Auth state hook
│   │   │   └── useCalculator.ts     # Calculator state hook
│   │   ├── components/
│   │   │   ├── Calculator.tsx       # Calculator UI
│   │   │   ├── AuthForm.tsx         # Login form
│   │   │   └── CalculationList.tsx  # List of calculations
│   │   └── types/
│   │       └── contracts.ts         # Shared interfaces
│   ├── tsconfig.json                # TypeScript config
│   └── package.json                 # Frontend dependencies
├── nginx/
│   ├── Dockerfile                   # Nginx Dockerfile
│   └── nginx.conf                   # Nginx config
└── scripts/
    └── migrate-db.sh                # DB migration script
```

### PORT TABLE

| Service             | Listening Port | Path                        |
|---------------------|---------------|-----------------------------|
| auth-service        | 8001          | backend/auth-service/       |
| calculator-service  | 8002          | backend/calculator-service/ |

### SHARED MODULES

| Shared path         | Imported by services                |
|---------------------|------------------------------------|
| backend/shared/     | auth-service, calculator-service    |

## 5. ENVIRONMENT VARIABLES

| Name                        | Type    | Description                                         | Example Value                |
|-----------------------------|---------|-----------------------------------------------------|------------------------------|
| POSTGRES_HOST               | string  | PostgreSQL host                                     | db                           |
| POSTGRES_PORT               | number  | PostgreSQL port                                     | 5432                         |
| POSTGRES_DB                 | string  | PostgreSQL database name                            | calcu                        |
| POSTGRES_USER               | string  | PostgreSQL username                                 | calcu_user                   |
| POSTGRES_PASSWORD           | string  | PostgreSQL password                                 | supersecret                  |
| REDIS_HOST                  | string  | Redis host                                          | redis                        |
| REDIS_PORT                  | number  | Redis port                                          | 6379                         |
| JWT_SECRET                  | string  | Secret for signing JWT tokens                       | myjwtsecret                  |
| JWT_EXPIRES_IN              | number  | JWT expiration time in seconds                      | 3600                         |
| REFRESH_TOKEN_SECRET        | string  | Secret for signing refresh tokens                   | myrefreshsecret              |
| REFRESH_TOKEN_EXPIRES_IN    | number  | Refresh token expiration time in seconds            | 604800                       |
| AUTH_SERVICE_PORT           | number  | Port for auth-service (must be 8001)                | 8001                         |
| CALCULATOR_SERVICE_PORT     | number  | Port for calculator-service (must be 8002)          | 8002                         |
| FRONTEND_PORT               | number  | Port for frontend dev server                        | 3000                         |
| NODE_ENV                    | string  | Node environment                                    | development                  |
| OAUTH_CLIENT_ID             | string  | OAuth provider client ID                            | abcdef123456                 |
| OAUTH_CLIENT_SECRET         | string  | OAuth provider client secret                        | secret987654                 |
| OAUTH_REDIRECT_URI          | string  | OAuth redirect URI                                  | http://localhost:3000/cb     |

## 6. IMPORT CONTRACTS

### Backend

- `from backend/shared/types/contracts import CalculationRequest, CalculationResponse, AuthRequest, AuthResponse, CalculationRecord`
- `from backend/shared/db/pool import pool`
- `from backend/auth-service/src/controllers/authController import login, refreshToken`
- `from backend/auth-service/src/services/userService import findUserByUsername, createUser`
- `from backend/auth-service/src/utils/jwt import signToken, verifyToken, signRefreshToken, verifyRefreshToken`
- `from backend/auth-service/src/middleware/validateToken import validateToken`
- `from backend/calculator-service/src/controllers/calculateController import calculate, getCalculations`
- `from backend/calculator-service/src/services/calculationService import saveCalculation, getUserCalculations`
- `from backend/calculator-service/src/middleware/requireAuth import requireAuth`
- `from backend/calculator-service/src/utils/validator import validateCalculationRequest`

### Frontend

- `import { CalculationRequest, CalculationResponse, AuthRequest, AuthResponse, CalculationRecord } from '../types/contracts'`
- `import { useAuth } from '../hooks/useAuth'`
- `import { useCalculator } from '../hooks/useCalculator'`
- `import Calculator from '../components/Calculator'`
- `import AuthForm from '../components/AuthForm'`
- `import CalculationList from '../components/CalculationList'`
- `import apiClient from '../api/client'`

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### React Hooks

- `useAuth() → { user, accessToken, refreshToken, loading, error, login, logout, refresh }`
  - `user: { username: string } | null`
  - `accessToken: string | null`
  - `refreshToken: string | null`
  - `loading: boolean`
  - `error: string | null`
  - `login: (data: AuthRequest) => Promise<void>`
  - `logout: () => void`
  - `refresh: () => Promise<void>`

- `useCalculator() → { result, calculations, loading, error, calculate, fetchCalculations }`
  - `result: number | null`
  - `calculations: CalculationRecord[]`
  - `loading: boolean`
  - `error: string | null`
  - `calculate: (data: CalculationRequest) => Promise<void>`
  - `fetchCalculations: () => Promise<void>`

### Components

- `Calculator` props: `{ onCalculate: (data: CalculationRequest) => void, loading: boolean, result: number | null }`
- `AuthForm` props: `{ onSubmit: (data: AuthRequest) => void, loading: boolean, error: string | null }`
- `CalculationList` props: `{ calculations: CalculationRecord[] }`

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Backend files:** `.ts` (TypeScript)
- **Project language:** TypeScript (all code files use `.ts` or `.tsx`)
- **Entry point:** `/src/main.tsx` (as referenced in `public/index.html` via `<script src="/src/main.tsx">`)
- **No `.jsx` or `.js` files are used in frontend or backend.**