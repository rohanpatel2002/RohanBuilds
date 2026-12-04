---
title: pgvector or Qdrant?
description: Postgres with pgvector keeps your stack boring until scale or query shape forces a split. Know the exit criteria before you operate two systems of record.
date: 2026-09-28
tag: AI
keywords: pgvector, Qdrant, vector database, semantic search, PostgreSQL, Docentra
relatedProject: docentra
draft: false
---

The industry loves a dedicated vector database. Most products I ship start with PostgreSQL and pgvector — same transaction boundary as the documents, same backups, same RLS story.

Qdrant (and friends) earn their keep later. The mistake is treating “later” as “day one,” or never defining what later means.

## Why pgvector wins early

On Docentra-shaped systems — JWT auth, private libraries, FastEmbed embeddings — the vector row wants to live next to the document row:

- One `tenant_id` / ACL model
- Transactions for upload → embed → index
- Familiar ops: migrations, replicas, `EXPLAIN`

Semantic search that cannot join metadata without a network hop is a tax you do not need at ten thousand chunks.

## Exit criteria for a split

I move vectors out when at least two of these show up:

1. **Query volume** that starves OLTP on the primary
2. **ANN features** or filter cardinality Postgres struggles to tune
3. **Corpus size** where reindex and vacuum windows become product risk
4. **Team capacity** to operate a second stateful service without heroic on-call

One metric alone is usually fixable with indexes, read replicas, or async embedding workers.

## Dual-write is the dangerous middle

The worst place is “Postgres is source of truth, Qdrant is eventually consistent, nobody owns the lag.” If you split:

- Document identity stays in Postgres
- Embedding pipeline is idempotent and replayable
- Rebuild-from-source is a rehearsed job, not a myth
- Authz still filters in the system that owns membership — or you push signed tenant filters into the vector query deliberately

## Start shared, instrument the split

Measure p95 retrieval latency, embed backlog, and lock time on the document tables. When those charts argue for Qdrant, you will know. Until then, pgvector is not a compromise — it is fewer moving parts with the same semantic idea.

A vector database is a scaling decision. Authorization and document identity remain product decisions. Keep them boring as long as the data allows.
