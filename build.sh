#!/usr/bin/env bash
set -e

# Install Bun
curl -fsSL https://bun.sh/install | bash
export BUN_INSTALL="$HOME/.bun"
export PATH="$BUN_INSTALL/bin:$PATH"

# Install frontend dependencies and build
bun install
bun run build

# Install Python dependencies
pip install -r requirements.txt
