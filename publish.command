#!/bin/bash
# Double-click in Finder → Right-click → Open
# Publish The Samaritan to GitHub (repo: DNDAAMJUNTA)

set -e
cd "$(dirname "$0")"

clear
echo "============================================"
echo "  PUBLISH — The Samaritan → GitHub"
echo "  Repo: DNDAAMJUNTA"
echo "============================================"
echo ""
echo "IMPORTANT — when git asks you TWO questions:"
echo ""
echo "  Username: SoumyadeepDas"
echo "            (exact spelling — then Enter)"
echo ""
echo "  Password: paste a Personal Access TOKEN"
echo "            (NOT your GitHub password)"
echo "            Create at: github.com/settings/tokens"
echo "            → Generate new token (classic) → check 'repo'"
echo ""
echo "  Do NOT paste multiple lines at the password prompt!"
echo ""
read -p "Press Enter when you have a token ready (or Ctrl+C to cancel)..."

echo ""
echo "Pushing now..."
echo ""

git push -u origin main

echo ""
echo "============================================"
echo "  DONE! Enable Pages on GitHub:"
echo "  Settings → Pages → main → / (root)"
echo ""
echo "  Live site:"
echo "  https://soumyadeepdas.github.io/DNDAAMJUNTA/"
echo "  Repo: https://github.com/SoumyadeepDas/DNDAAMJUNTA"
echo "============================================"
read -p "Press Enter to close..."
