#!/usr/bin/env bash
# Run the fashion-store site locally. Requires Node.js (nodejs.org or brew install node).
set -e
cd "$(dirname "$0")"
if ! command -v npm &>/dev/null; then
  echo "Node.js/npm not found. Install from https://nodejs.org or run: brew install node"
  exit 1
fi
echo "Installing dependencies..."
npm install
echo "Starting dev server at http://localhost:3000"
npm run dev
