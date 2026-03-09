#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "Building frontend..."
cd "$ROOT_DIR/frontend"
npm install
npm run build

echo "Building backend..."
cd "$ROOT_DIR/backend"
dotnet restore
dotnet build --no-restore
dotnet test --no-build

echo "Building docker images..."
cd "$ROOT_DIR"
docker compose build

echo "Build completed successfully."
