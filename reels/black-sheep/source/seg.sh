cd "$(dirname "$0")"; for n in $(seq $1 36 $(($2-1))); do e=$((n+36)); [ $e -gt 1944 ] && e=1944; echo $n $e; done | xargs -P 4 -L1 node render.js film f; echo SEGDONE
