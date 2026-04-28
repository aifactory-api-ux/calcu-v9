#!/bin/bash
set -e

echo "=== Calcu v9 Startup Script ==="

if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed"
    exit 1
fi

if ! command -v docker-compose &> /dev/null && ! command -v docker compose &> /dev/null; then
    echo "Error: Docker Compose is not installed"
    exit 1
fi

COMPOSE_CMD="docker-compose"
if ! command -v docker-compose &> /dev/null; then
    COMPOSE_CMD="docker compose"
fi

echo "Building and starting containers..."
$COMPOSE_CMD up -d --build

echo "Waiting for services to be healthy..."
sleep 5

FRONTEND_PORT=${FRONTEND_PORT:-3000}
echo ""
echo "=== Services Started ==="
echo "Frontend: http://localhost:${FRONTEND_PORT}"
echo ""
echo "To stop: $COMPOSE_CMD down"
echo "To view logs: $COMPOSE_CMD logs -f"