#!/bin/zsh
# Commit one finished week page and tick it:  finish-week.sh mathematical-.../week-05 "MFML week 5"
set -e
cd "$(dirname $0)/../../../.."
base=library/ai-ml-course/semester-1; list=sources/library/ai-ml-course/opus-4-6-progress.md
grep -qF -- "- [ ] $1: week page" $list || { echo "not an open line in the list"; exit 1; }
sed -i '' "s#^- \[ \] $1: week page#- [x] $1: week page#" $list
# Only these paths go into the commit: other sessions may have work in this checkout.
w=sources/$base/$1/working_folder; rm -f $w/jobs/00-week-page/run.*(N)
paths=(src/content/$base/$1 $w sources/library/ai-ml-course/terms.md $list "${@:3}"); paths=(${paths:#})
git add $paths
git commit -qm "feat(library): $2, the week page and terms" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" -- $paths
git log --oneline -1; echo "next: $(grep -m1 '^- \[ \]' $list)"
git push -q origin HEAD || echo "not pushed: try again later"
