#!/bin/zsh
# npm test in one of three private copies of the site, so that several agents can test at once.
# Two builds in one folder break each other (they share node_modules/.astro).
# The copies sit in a throwaway folder; the first run of each clones node_modules, later runs
# copy only what changed. Pass another command to run it in the copy instead of npm test.
REPO="$(cd "$(dirname $0)/../../../.." && pwd)"
SLOTS=$HOME/Library/Caches/gck-test-slots   # outside the repo, so the local site does not watch the copies
mkdir -p $SLOTS; touch $SLOTS/.metadata_never_index
if [[ $1 == --slot ]]; then
  S=$2; shift 2
  mkdir -p $S/site
  [[ -d $S/site/node_modules ]] || { cp -cR $REPO/node_modules $S/nm.new && mv $S/nm.new $S/site/node_modules }
  rsync -a --delete --exclude=/node_modules --exclude=/.git --exclude=/sources --exclude=/dist --exclude=/.astro $REPO/ $S/site/
  cd $S/site && exec "$@"
fi
[[ $# -eq 0 ]] && set -- npm test
while true; do
  for n in 1 2 3; do
    lockf -k -s -t 0 $SLOTS/$n.lock $0 --slot $SLOTS/$n "$@"; code=$?
    [[ $code -ne 75 ]] && exit $code     # 75: this copy is busy, try the next
  done
  sleep 2
done
