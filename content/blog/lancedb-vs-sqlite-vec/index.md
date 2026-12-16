---
title: "I moved search over my messages to LanceDB, and it got no faster"
description: "On synthetic data the LanceDB vector database searched 4-5 times faster than a full scan in sqlite-vec. On my 1.1 M vectors it took 7.2 GB, and search got slower. I go through what sat in those 7 GB, what we did wrong with LanceDB and why SQLite stays the default."
seoTitle: "LanceDB vs sqlite-vec on 1.1 M vectors of my messages"
seoDescription: "On synthetic data LanceDB searched 4-5 times faster than sqlite-vec. On 1.1 M vectors of my messages it took 7.2 GB, and search got no faster."
date: 2026-12-15
tags: [search, benchmarks]
cover: ./cover.jpg
coverAlt: "LanceDB 7.2 GB for 1.1 M vectors. A dark card with a table, What the 7.2 GB held, and an ink cat in a blue apron lies stretched out along the top edge of the card"
author: viacheslav-ptsarev
draft: false
---

I moved semantic search in WireCat from SQLite to LanceDB. It is a vector database that runs right inside the process, with no server, and it is what people usually pick when there are a million vectors and everything has to stay local. On synthetic data it searched 4-5 times faster. On my real store `wcat search all` with a cold cache got slower, and the LanceDB folder took 7.2 GB. In this post:

- what actually sat in those 7 GB
- why a fast test on one query said nothing about the whole search
- what was wrong in our code and what I fixed
- why SQLite still stays the default after all the fixes

## Where a million vectors come from and why a full scan

WireCat keeps my messages, mail, notes etc. in one local SQLite store, for me that is 9.4 GB. The texts are cut into chunks, and every chunk has a 768-number vector from embeddinggemma, about 1.1 M vectors in all. `wcat search all` searches all sources at once, by words and by meaning, and it is the main command my agent uses to search my data.

For semantic search we use sqlite-vec. Version 0.1.9, the one we install, has no index for approximate search at all, only a full scan. DiskANN and IVF are already in the main branch (IVF also behind an experimental build flag), but they did not make it into our version, and if you ask 0.1.9 for a table `indexed by diskann(...)`, it answers "could not parse vector column". So we scan a compressed int8 copy of all vectors (about 1 GB), take the 200 best candidates and rescore them with the full float vectors.

On a million vectors this works, but every search reads the whole int8 copy. I had added LanceDB as an option (`vector_backend: lancedb`) before this whole story, after a measurement on 454,842 vectors from my Telegram, where the LanceDB IVF_PQ index searched in about 0.1 s with a cold cache and the int8 scan in 1.1-1.4 s. I did not measure on the whole store back then, because the disk had 1.8 GB left, and building the copy needs about twice as much space as the vectors themselves.

## First, it wasn't the vectors that were slow

Before I got to LanceDB, I was figuring out why a cold `search all` (when the store file is not in the OS cache) took 15-17 s. It turned out the store had simply gotten fragmented. 2.57 GB of 10.9 were empty pages, and the int8 vector table sat on the disk in 2,533 pieces, because it was filled bit by bit in between other writes. I compacted the store with `VACUUM INTO`, it became 8.9 GB (it has grown again since), and a cold `search all` went down to 6-7 s.

A day later it took 21-23 s again, up to 31 in some runs. The query itself added a little (that measurement had a date filter and this one didn't), the int8 table added a little, it had fragmented again after more rows were added. But mostly it was our code - `search all` got a separate lane for my own messages, and one of its queries, to find my messages, read every row of the messages table and checked the `outgoing` field. That is 865 MB with a cold cache. The store already had an index that answers this right away, SQLite just picked another one. After the fix the same query reads 40 MB, and once my messages were also ranked through the int8 index, a cold `search all` went from 23-31 s to 13-15 s and from 2.8 to 1.7 GB read.

While I was at it, I went through all 258 distinct queries of one cold search to see if there were other places where we scan a table though we could use an index. Everything else went through indexes or read small tables. Only the vector scan was left, and sqlite-vec has no index for it.

## Why one fast query did not make the whole search fast

Then I ran LanceDB on synthetic data the size of my store at the time, 988,000 vectors of 768 numbers. One search in a new process with a cold cache took 0.72-0.75 s and read 177-181 MB, and the int8 scan took 2.7-3.5 s and about 970 MB. The same page said right away that it measured one search over messages, while `search all` makes about 90, and that the copy would take about 6 GB. But it was 4-5 times faster and read 5 times less, so I turned it on for myself:

```sh
wcat config set vector_backend lancedb
```

The first attempt died after 30 s at 68,000 vectors out of 1.13 M, because the config command had a short timeout, and copying a million vectors takes longer than that. On the second attempt, with `--timeout 30m`, the copy got built. A cold `search all` after that:

| Backend | Cold `search all` | Read from disk |
| --- | ---: | ---: |
| SQLite, int8 scan | 13-15 s | 1.7-1.8 GB |
| LanceDB | 16-17 s | 2.4-2.5 GB |

It got worse. And the folder with the copy weighed 7.2 GB.

`search all` goes through messages, mail, notes etc., separately for each account, and in the end sends LanceDB 83 queries, one after another. 45 of them went to "data type and account" pairs that have no rows at all. Memory, for example, asked every account separately, 38 queries. A similar single query over the biggest group of messages on my real folder took 0.68 s and 196 MB, so the measurement itself was right, it is just 1 query out of 83.

## What sat in the 7 GB

At this point I asked why we need LanceDB at all, whether we use it right and what these 7 GB are, are they really vectors?

Yes, half of it is vectors. 1,127,158 rows of 768 float32 numbers at 4 bytes each is exactly 3.46 GB, and that is how much the vector column takes. Float vectors don't compress, everything else LanceDB compresses well. The other half is our mistake, a copy of the data from before compaction that nothing reads anymore.

| What | Size |
| --- | ---: |
| Vectors that are actually searched | 3.46 GB |
| Other columns (id, hash, chat, date etc.) | about 48 MB |
| IVF_PQ index (48 bytes per vector) | 63 MB |
| B-tree indexes on filters | 28 MB |
| Copy of the data from before compaction | 3.53 GB |
| Indexes of that old copy | 116 MB |
| Total | 7.24 GB |

LanceDB keeps versions of a table, and after compaction the old files stay until cleanup removes them. Our code ran compaction and cleanup in one call, and cleanup deleted versions older than 10 minutes. The versions that compaction had just replaced were a few seconds old, so cleanup did not touch them. The next chance came an hour later, and only if sync wrote something, or after 10,000 new rows. So right after every build the folder was twice as big as it needed to be, and it stayed that way for at least an hour.

On top of that, if you look at the whole disk, with LanceDB the same vectors are stored three times: float32 in SQLite (3.18 GB, the source of truth), the int8 copy in the same place (0.98 GB, it stays as a fallback) and float32 once more in LanceDB.

**Did we use it right?** I ran a read-only [audit of the folder](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/lancedb-settings/README.md#before-the-fix-what-the-72-gb-held-read-only-audit-lancedb-0421), with the same LanceDB version that WireCat installs.

nprobes over all partitions was right. An IVF index splits the vectors into partitions and usually looks only at the nearest ones. We looked at all of them, and that looked like a full scan, but it isn't, because this reads only the compressed PQ codes (63 MB for the whole folder, once per process), not the vectors themselves. And we can't use fewer because of the account filter, the nearest partitions often have no rows of the right account at all. On a group of documents of about 2,000 rows, 32 partitions found 0.88 of the right top 10, 16 partitions 0.62, 8 partitions 0.42. On harder queries the automatic choice of the number of partitions found half of the answer in small groups.

But refineFactor 100 was a mistake. PQ stores a vector in 48 bytes, that is coarse, so LanceDB takes `limit × refineFactor` candidates and reads the full vector for each to sort them exactly. We already asked LanceDB for 4 times more results than we need, so one query over messages read 400 × 100 = 40,000 full vectors (123 MB of random reads), and over mail 80,000. Here refine only decides which rows to return, and our code recomputes the order from the SQLite vectors anyway, so 100 was much more than needed.

If the filters threw out too many candidates, the code widened the search 4x, again and again, up to 4096. With refine 100, one such query over the biggest group (about 530,000 messages) read 409,600 full vectors, 1.6 GB in 6.3 s. Just reading that whole group and scanning it exactly is the same 1.67 GB in 1.1 s. So at this point the index was 5 times slower than a scan, because it read the same data, only scattered. I did not measure how often a real search gets to 4096, this is the worst case.

We can't drop refine completely either, that loses a quarter to a half of the right top. On my vectors refine 20 kept 0.998 of the exact top 100 among the candidates in the biggest group and read 45% of what refine 100 reads. In smaller groups (there it is the top 50 among 200 candidates) it was 0.993 on average, but only 0.64 in the worst one.

## What I fixed and how it went on my store

I fixed 3 things: refine 20 instead of 100 at every widening step, skipping "type and account" pairs that have no rows (this is checked against the int8 index table, in both backends), and cleanup that leaves one version after compaction. The last one has a side effect - a search in another process that was reading the deleted version right then gets an error and falls back to int8. nprobes stayed at all partitions.

On a synthetic rerun of `search all` (253,000 vectors, queries of the same shape as on my store, but the biggest group is 110,000, not 530,000):

| | Before | After |
| --- | ---: | ---: |
| Queries to LanceDB | 83 | 37 |
| Read by LanceDB | 788 MB | 512 MB |
| LanceDB time, cold cache | 5.7 s | 4.5 s |
| int8 SQLite on the same rerun | 351 MB, 3.7 s | 351 MB, 3.7 s |
| Folder after maintenance | 3.2 GB, 42 versions | 0.8 GB, 1 version |

int8 stayed faster here too. But the fix also made something worse - on the biggest synthetic group refine 20 found 0.891 of the exact top 100 instead of 0.997. Without filters it always found the top 10, and with filters 0.990. On my real vectors the audit before the fix measured 0.998 at refine 20, but after the fix I did not recheck it on my data.

Then the fix went out in a release, and I [ran 3 queries on my store](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/lancedb-settings/README.md#after-the-release-cold-search-all-on-the-owners-store), each twice with a cold cache (pages dropped with `posix_fadvise`) and a warm one. I measured on a Linux laptop (24 threads, NVMe), load average was 1.4-2.5.

| Query | LanceDB, cold | Read | SQLite int8, cold | Read | Warm, LanceDB / SQLite |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 14.4 / 12.4 s | 1,972 / 1,874 MB | 12.0 / 13.4 s | 1,618 / 1,721 MB | 4.0 / 3.6 s |
| 2 | 19.6 / 20.0 s | 2,138 / 2,127 MB | 18.8 / 31.9 s | 1,856 / 1,856 MB | 5.6 / 6.0 s |
| 3 | 17.8 / 17.8 s | 2,146 / 2,147 MB | 17.4 / 17.4 s | 1,918 / 1,920 MB | 4.8 / 5.0 s |

The 31.9 s for SQLite in the second query is a load spike on the machine, another run of the same query took 18.8 s. On time it came out almost a draw. With a cold cache LanceDB is 0.4-1 s slower on average over two runs (in the first query one run is faster, the other slower), but with 2 runs that is within noise, and with a warm cache it is sometimes faster, sometimes slower. LanceDB reads 150-350 MB more on every query. And on top of that there is the copy on disk, a clean folder is about 3.6 GB going by the audit, and I have not re-measured my own folder after the fix yet.

So SQLite with int8 stays the default, and LanceDB will be an option. Also its library is 240 MB, and there is no build for Intel Macs. I don't think LanceDB itself is to blame here. The fix removed about 2/3 of the extra reads, so most of it was in our settings. The rest seems to come from how it works, refine reads full vectors scattered around, and the int8 scan reads them sequentially (that is how it is on synthetic data, on my own store I did not trace it). On synthetic data one LanceDB query was 4-5 times faster. But for us `search all` is a few dozen small queries with an account filter in a new process, and a float copy of all vectors already sits in SQLite, so for us LanceDB is basically a second copy of the same thing.

The numbers also show that a cold `search all` takes 12-20 s, and the vector part of it reads well under 1 GB. So most of the cold time now seems to go somewhere other than the vectors. I worked this out from bytes and did not measure time per part, so I don't know yet where exactly it goes.

## What I did not measure

- Where the rest of the cold `search all` time goes, if not to the vectors.
- LanceDB with fewer partitions or with other indexes (IVF_SQ, HNSW), and float16 vectors.
- The size of the LanceDB folder on my store after the cleanup fix. I worked out 3.6 GB from the audit, and did not re-measure the folder itself.
- Search recall on my data after the fix. 0.998 is a measurement on my vectors before it, 0.891 on synthetic data after it.
- macOS and Windows. All measurements are on one Linux laptop, and times on it drift with the load, bytes are more stable.

All measurements and scripts are in cli-testing: [LanceDB settings before and after the fix](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/lancedb-settings/README.md), [why search all got slow again and LanceDB on 988,000 vectors](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/search-all-own-lane/README.md), [what a cold search all reads and store compaction](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/search-all-cold-reads/README.md). How search in WireCat works is [in the docs](/en/docs/search-architecture).

If you have run LanceDB or another vector database on a million of your own vectors and found settings where it beats a full scan, let me know, I'll test them on my store.
