#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

echo "→ Building..."
npm run build

if ! gh auth status &>/dev/null; then
  echo "→ GitHub CLI not authenticated. Run: gh auth login"
  exit 1
fi

if ! git remote get-url origin &>/dev/null; then
  gh repo create pickledger --public --source=. --remote=origin --push
else
  git push -u origin main
fi

if ! npx vercel whoami &>/dev/null; then
  echo "→ Vercel not authenticated. Run: npx vercel login"
  exit 1
fi

echo "→ Deploying to Vercel..."
npx vercel --prod --yes

echo "✓ Done"