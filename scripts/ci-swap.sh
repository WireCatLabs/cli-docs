#!/bin/sh
# next build peaked near 22 GB (Turbopack minifying server code, plus page workers) and near 12 GB once the agent
# files moved out of it (lib/agent-files.ts, 2026-12-07); the swap stays as headroom. The runner has 16 GB of RAM and
# a small swap file (3 GB /swapfile on 2026-12-07); with too little the build stalls until the job times out instead of
# failing. One 16 GB file replaces whatever swap the runner came with.
set -eu

file=/mnt/next-build.swap
free -h
swapon --show
df -h / /mnt

old=$(swapon --show=NAME --noheadings)
sudo swapoff -a
for path in $old; do
  if [ -f "$path" ]; then sudo rm -f "$path"; fi
done
sudo fallocate -l 16G "$file"
sudo chmod 600 "$file"
sudo mkswap "$file"
sudo swapon "$file"

swapon --show
free -h
