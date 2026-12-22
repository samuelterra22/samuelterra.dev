#!/usr/bin/env sh
# Barra commit assinado por IA no pull request (docs/writing-checks.md, item 5).
# Uso: scripts/check-commits.sh <base>   (ex.: origin/master)
set -eu
base="${1:-origin/master}"
bad=$(git log --format='%h|%an <%ae>|%cn <%ce>%n%b' "$base"..HEAD | grep -i -E \
  'noreply@anthropic\.com|^[0-9a-f]+\|claude|co-authored-by:.*(claude|anthropic|copilot|cursor|chatgpt|openai)|generated with|🤖' || true)
if [ -n "$bad" ]; then
  echo "Commit com autoria ou assinatura de IA. Refaça os commits no nome de Samuel Terra numa branch nova:"
  echo "$bad"
  exit 1
fi
echo "Commits: todos no nome do autor, sem assinatura de IA."
