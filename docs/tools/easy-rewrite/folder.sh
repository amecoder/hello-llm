#!/usr/bin/env bash
# Rewrite, score, polish once if the folder misses the 50% bar, score again.
# usage: folder.sh <guide folder name>...   (run from the repository root, outside the sandbox)
set -euo pipefail
tools=docs/tools/easy-rewrite
work=.easy-rewrite/work
for name in "$@"; do
  files=(guide/"$name"/[0-9][0-9]-*.md)
  python3 $tools/rewrite.py $work "${files[@]}" | tee ".easy-rewrite/$name.log"
  if grep -qE "LIMIT|FAIL" ".easy-rewrite/$name.log"; then echo "STOP $name"; exit 1; fi
  python3 $tools/judge.py ".easy-rewrite/$name.1.json" 3 "${files[@]}" > ".easy-rewrite/$name.1.txt"
  before=$(grep "== $name:" .easy-rewrite/before.txt | awk '{print $NF}')
  after=$(grep "== $name:" ".easy-rewrite/$name.1.txt" | awk '{print $NF}')
  echo "== $name 1차: $before -> $after"
  if awk "BEGIN{exit !($after > $before / 2)}"; then
    # only chapters with 4 or more stuck places
    mapfile -t hard < <(awk '/^guide/ && $NF >= 4 {print $1}' ".easy-rewrite/$name.1.txt")
    python3 $tools/polish.py $work "${hard[@]}" | tee ".easy-rewrite/$name.polish.log"
    python3 $tools/judge.py ".easy-rewrite/$name.2.json" 3 "${files[@]}" > ".easy-rewrite/$name.2.txt"
    echo "== $name 2차: $before -> $(grep "== $name:" ".easy-rewrite/$name.2.txt" | awk '{print $NF}')"
  fi
done
