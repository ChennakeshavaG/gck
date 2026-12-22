#!/bin/zsh
# Commit one checked post on this machine, tick it in the progress list, name the next one.
#   finish-post.sh mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices "MFML week 5: diagonal matrices"
set -e
cd "$(dirname $0)/../../../.."
base=library/ai-ml-course/semester-1; list=sources/library/ai-ml-course/opus-4-6-progress.md
post=$1; week=${post:h}; name=${post:t}
job=sources/$base/$week/working_folder/jobs/$name
[[ -f $job/checked.md && -f src/content/$base/$post.md ]] || { echo "not checked, or not in the blog folder"; exit 1; }
if ! python3 -I -c 'import sys; t=open(sys.argv[1]).read(); sys.exit(chr(8211) in t or chr(8212) in t)' src/content/$base/$post.md; then echo "has a long dash"; exit 1; fi
grep -qF -- "- [ ] $post" $list || { echo "not an open line in the list"; exit 1; }
sed -i '' "s#^- \[ \] $post\$#- [x] $post#" $list
rm -f $job/run.jsonl $job/run.err
git add $job src/content/$base/$post.md src/content/$base/$week/index.md $list .claude/skills/ln
[[ -n "$3" ]] && git add "${@:3}"
git commit -qm "feat(library): $2, written by Opus 4.6" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git log --oneline -1
echo "done $(grep -c '^- \[x\] .*/[0-9]' $list), next: $(grep -m1 '^- \[ \]' $list)"
