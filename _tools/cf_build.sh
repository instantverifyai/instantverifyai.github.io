#!/usr/bin/env bash
# Cloudflare Pages build: publish the site as GitHub Pages did (Jekyll skipped "_" folders),
# without repo-only files. Output: dist/
set -euo pipefail
rm -rf dist && mkdir dist
rsync -a --exclude '.git' --exclude '.github' --exclude '_*' --exclude 'dist' \
  --exclude 'README.md' --exclude 'CNAME' --exclude '*.py' --exclude 'wrangler.toml' --exclude 'node_modules' --exclude '.wrangler' ./ dist/
cp _tools/cf_headers dist/_headers
