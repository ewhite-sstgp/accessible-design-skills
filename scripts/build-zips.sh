#!/usr/bin/env bash
# Builds dist/<skill>.zip for every folder in skills/ that has a SKILL.md.
# Packages committed files only, so commit before you build.
set -euo pipefail
cd "$(dirname "$0")/.."

rm -rf dist
mkdir dist
count=0
for skill_file in skills/*/SKILL.md; do
  [ -f "$skill_file" ] || continue
  dir=$(dirname "$skill_file")
  name=$(basename "$dir")
  # README.md and evals/ are for people browsing the repo; the installed skill
  # doesn't need them. autocrlf=false keeps line endings the same on Windows.
  git -c core.autocrlf=false archive --format=zip --prefix="$name/" \
    -o "dist/$name.zip" "HEAD:$dir" . ':(exclude)README.md' ':(exclude)evals'
  echo "Built dist/$name.zip"
  count=$((count + 1))
done

if [ "$count" -eq 0 ]; then
  echo "Error: no skills found in skills/." >&2
  exit 1
fi
