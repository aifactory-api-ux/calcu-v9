# Calcu v9

A basic calculator SPA built with React 18 and TypeScript 5.

## Features

- Numeric buttons (0-9)
- Decimal point support
- Addition (+) and subtraction (-)
- Equals (=) for results
- Clear (C/AC) functionality
- Responsive design (44x44px minimum button size)
- Dockerized frontend with Nginx

## Quick Start

### Option 1: Docker Compose (Recommended)

```bash
cp .env.example .env
./run.sh
```

Access at http://localhost:3000

### Option 2: Local Development

```bash
cd frontend
npm install
npm run dev
```

Access at http://localhost:3000

### Option 3: Build Static Site

```bash
cd frontend
npm install
npm run build
```

Output in `frontend/dist/`

## Project Structure

```
.
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── Calculator.tsx
│   │   ├── main.tsx
│   │   ├── styles.css
│   │   ├── types.ts
│   │   └── utils.ts
│   ├── public/
│   │   └── index.html
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── nginx/
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── run.sh
└── README.md
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Default | Description |
|----------|---------|-------------|
| FRONTEND_PORT | 3000 | Port for frontend |

## Docker Commands

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down

# Rebuild
docker-compose up -d --build
```

## Tech Stack

- React 18.2.0
- TypeScript 5.3.0
- Vite 5.0.0
- Nginx 1.25.x
- Docker 24.x