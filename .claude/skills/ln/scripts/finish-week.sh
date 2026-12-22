#!/bin/zsh
# Commit one finished week page and tick it:  finish-week.sh mathematical-.../week-05 "MFML week 5"
set -e
cd "$(dirname $0)/../../../.."
base=library/ai-ml-course/semester-1; list=sources/library/ai-ml-course/opus-4-6-progress.md
grep -qF -- "- [ ] $1: week page" $list || { echo "not an open line in the list"; exit 1; }
sed -i '' "s#^- \[ \] $1: week page#- [x] $1: week page#" $list
git add src/content/$base/$1 sources/library/ai-ml-course/terms.md $list .claude/skills/ln
[[ -n "$3" ]] && git add "${@:3}"
git commit -qm "feat(library): $2, the week page and terms" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git log --oneline -1; echo "next: $(grep -m1 '^- \[ \]' $list)"
