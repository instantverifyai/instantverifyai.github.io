#!/usr/bin/env bash
# Build dist/ for the Cloudflare Worker: the site files minus repo/tooling files.
set -euo pipefail
rm -rf dist && mkdir dist
tar -cf - --exclude='./.git' --exclude='./.github' --exclude='./_*' --exclude='./dist' \
  --exclude='./README.md' --exclude='./CNAME' --exclude='*.py' --exclude='./wrangler.toml' \
  --exclude='./node_modules' --exclude='./.wrangler' --exclude='./.gitignore' . | tar -xf - -C dist
cp _tools/cf_headers dist/_headers
echo "dist: $(find dist -type f | wc -l) files"
