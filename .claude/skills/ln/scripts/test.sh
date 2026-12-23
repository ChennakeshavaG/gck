#!/bin/zsh
# npm test in one of three private copies of the site, so that several agents can test at once.
# Two builds in one folder break each other (they share node_modules/.astro).
# The copies sit in a throwaway folder; the first run of each clones node_modules, later runs
# copy only what changed. Pass another command to run it in the copy instead of npm test.
# Every npm test covers the whole site, so requests share runs: a request takes the result of
# any run that copied the site after the request was made, and waits for one already under way.
REPO="$(cd "$(dirname $0)/../../../.." && pwd)"
SLOTS=$HOME/Library/Caches/gck-test-slots   # outside the repo, so the local site does not watch the copies
RUNS=$SLOTS/runs                            # START.PID.out and, once finished, START.PID.code
mkdir -p $RUNS; touch $SLOTS/.metadata_never_index
zmodload zsh/datetime
# Node keeps a compiled copy of every page a build makes and never clears it: 65 GB in one night.
export NODE_DISABLE_COMPILE_CACHE=1

if [[ $1 == --slot ]]; then
  S=$2; shift 2
  if [[ "$*" == "npm test" ]]; then
    # When was this asked for? A waiting script started by an older version does not say, so
    # work it out from how long it has been running (its pid is the parent of our parent).
    if [[ -z $GCK_ASKED ]]; then
      t=(${(s.:.)$(ps -o etime= -p $(ps -o ppid= -p $PPID) | tr -d ' ' | tr - :)})
      secs=0; for p in $t; do secs=$(( secs * 60 + 10#$p )); done
      GCK_ASKED=$(( EPOCHSECONDS - secs ))
    fi
    for f in $RUNS/*.out(NOn); do
      id=${f:t:r}; [[ ${id%.*} -gt $GCK_ASKED ]] || break
      if [[ -f $RUNS/$id.code ]]; then
        cat $f; echo "(whole-site test run, shared; it started after your request)"
        exit $(<$RUNS/$id.code)
      fi
      kill -0 ${id#*.} 2>/dev/null && exit 75     # still running: wait for it
    done
    find $RUNS -type f -mmin +60 -delete
    ID=$EPOCHSECONDS.$$; : > $RUNS/$ID.out
  fi
  mkdir -p $S/site
  [[ -d $S/site/node_modules ]] || { cp -cR $REPO/node_modules $S/nm.new && mv $S/nm.new $S/site/node_modules }
  rsync -a --delete --exclude=/node_modules --exclude=/.git --exclude=/sources --exclude=/dist --exclude=/.astro $REPO/ $S/site/
  cd $S/site
  [[ -z $ID ]] && exec "$@"
  "$@" > $RUNS/$ID.out 2>&1; code=$?
  echo $code > $RUNS/$ID.tmp && mv $RUNS/$ID.tmp $RUNS/$ID.code
  cat $RUNS/$ID.out; exit $code
fi

[[ $# -eq 0 ]] && set -- npm test
export GCK_ASKED=$EPOCHSECONDS
# A run made after our request: finished gives its result; under way means wait. Uses only
# what the shell has built in, so a queue of waiting requests costs the machine nothing.
run_for_us() {
  local f id
  for f in $RUNS/*.out(NOn); do
    id=${f:t:r}; [[ ${id%.*} -gt $GCK_ASKED ]] || return 0
    if [[ -f $RUNS/$id.code ]]; then
      cat $f; echo "(whole-site test run, shared; it started after your request)"
      exit $(<$RUNS/$id.code)
    fi
    kill -0 ${id#*.} 2>/dev/null && return 1
  done
  return 0
}
while true; do
  if [[ "$*" != "npm test" ]] || run_for_us; then
    for n in 1 2 3; do
      lockf -k -s -t 0 $SLOTS/$n.lock $0 --slot $SLOTS/$n "$@"; code=$?
      [[ $code -ne 75 ]] && exit $code     # 75: this copy is busy, or a run is under way
    done
  fi
  sleep $(( 4 + RANDOM % 4 ))
done
