#!/bin/sh
# Parses every Varn source in a checkout of varn-lang/varn and fails if more
# than $MAX_FAILING files contain ERROR/MISSING nodes.
# usage: scripts/scan-corpus.sh <path-to-varn-checkout>
set -eu
root="${1:?path to a varn-lang/varn checkout}"
max="${MAX_FAILING:-5}"
list="$(mktemp)"
trap 'rm -f "$list"' EXIT
find "$root/std" "$root/examples" "$root/tests" -name '*.vn' \
  -not -path '*/errors/*' -not -path '*/planned/*' > "$list"
total="$(wc -l < "$list" | tr -d ' ')"
failing="$(tree-sitter parse --quiet --paths "$list" 2>&1 | grep -c 'ERROR\|MISSING' || true)"
echo "files: $total, with parse errors: $failing (allowed: $max)"
[ "$failing" -le "$max" ]
