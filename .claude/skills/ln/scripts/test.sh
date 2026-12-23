#!/bin/zsh
# npm test, one at a time: two builds in this folder at once break each other.
cd "$(dirname $0)/../../../.." && exec lockf -k /tmp/gck-build.lock npm test
