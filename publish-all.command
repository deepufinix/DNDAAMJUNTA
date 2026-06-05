#!/bin/bash
# Complete publish: create repo (if needed) + push + Pages instructions
set -e
cd "$(dirname "$0")"

REPO="DNDAAMJUNTA"
USER="deepufinix"
ORIGIN="https://github.com/${USER}/${REPO}.git"
SITE="https://deepufinix.github.io/${REPO}/"

clear
echo "=============================================="
echo "  THE SAMARITAN — FULL PUBLISH"
echo "  Repo: ${USER}/${REPO}"
echo "  Live: ${SITE}"
echo "=============================================="
echo ""

git remote set-url origin "$ORIGIN" 2>/dev/null || git remote add origin "$ORIGIN"

if command -v gh >/dev/null 2>&1; then
  echo "Using GitHub CLI..."
  gh auth status || { echo "Run: gh auth login"; exit 1; }
  gh repo view "${USER}/${REPO}" 2>/dev/null || gh repo create "${REPO}" --public --source=. --remote=origin
  git add -A
  git commit -m "Publish The Samaritan website" 2>/dev/null || true
  git push -u origin main
  echo ""
  echo "Enable Pages: gh repo edit ${USER}/${REPO} --enable-pages"
  gh api "repos/${USER}/${REPO}/pages" -X POST -f build_type=workflow 2>/dev/null || true
else
  echo "GitHub CLI not found — using git push..."
  echo ""
  echo "Username: ${USER}"
  echo "Password: ghp_ token (NOT GitHub password)"
  echo ""
  git add -A
  git commit -m "Publish The Samaritan website" 2>/dev/null || true
  git push -u origin main
fi

echo ""
echo "=============================================="
echo "  AFTER PUSH — enable Pages on GitHub:"
echo "  1. ${ORIGIN}"
echo "  2. Settings → Pages"
echo "  3. Source: GitHub Actions  (or branch main / root)"
echo "  4. Open: ${SITE}"
echo "  Live URL: https://deepufinix.github.io/DNDAAMJUNTA/"
echo "=============================================="
read -p "Press Enter to close..."
