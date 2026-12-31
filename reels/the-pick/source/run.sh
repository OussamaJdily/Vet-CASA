cd "$(dirname "$0")"; for n in $(seq 0 22 659); do echo $n $((n+22)); done | xargs -P 4 -L1 node render.js film f
bash mux.sh
