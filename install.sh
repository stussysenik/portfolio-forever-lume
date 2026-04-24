#!/usr/bin/env bash
set -euo pipefail

echo "============================================"
echo "  Portfolio Forever — Lume Edition"
echo "  Installation Script"
echo "============================================"

# Check for Deno
if ! command -v deno &> /dev/null; then
    echo "Deno not found. Installing Deno..."
    curl -fsSL https://deno.land/install.sh | sh
    export PATH="$HOME/.deno/bin:$PATH"
fi

echo "Deno version: $(deno --version | head -1)"

# Install Lume CLI if not present
if ! command -v lume &> /dev/null; then
    echo "Installing Lume CLI..."
    deno install -A -f -g -n lume https://deno.land/x/lume/cli.ts
fi

echo "Lume installed: $(lume --version)"

# Build the site
echo "Building site..."
lume

echo ""
echo "============================================"
echo "  Build complete!"
echo "  Output: ./_site"
echo "  Run 'lume --serve' to start dev server"
echo "============================================"
