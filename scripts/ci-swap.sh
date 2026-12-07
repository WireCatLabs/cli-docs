#!/bin/sh
# next build peaks near 22 GB (Turbopack minifying server code, plus page workers). The runner has 16 GB of RAM and
# either no swap or the Azure agent's 4 GB /mnt/swapfile; with too little the build stalls until the job times out
# instead of failing. One 16 GB file replaces whatever swap the runner came with.
set -eu

file=/mnt/next-build.swap
free -h
swapon --show
df -h / /mnt

sudo swapoff -a
sudo rm -f /mnt/swapfile
sudo fallocate -l 16G "$file"
sudo chmod 600 "$file"
sudo mkswap "$file"
sudo swapon "$file"

swapon --show
free -h
