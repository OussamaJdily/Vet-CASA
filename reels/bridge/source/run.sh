# run.sh dir frames : renders in 4 parallel parts
cd "$(dirname "$0")/$1"; seq 0 40 $(($2-1)) | xargs -P 4 -I{} sh -c 'e=$(({}+40)); [ $e -gt '$2' ] && e='$2'; node render.js f {} $e'; ls seg_*.mkv | sed "s/.*/file '&'/" > sl.txt; echo DONE $1
