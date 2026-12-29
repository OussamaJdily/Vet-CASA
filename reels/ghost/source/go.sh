seq 0 15 509 | xargs -P 4 -I{} sh -c 'a={}; node render.js v $a $((a+15))'; bash fin.sh; echo FINISHED
