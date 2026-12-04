---
title: Edge Functions Are Not a Security Model
description: Serverless at the edge is a deploy shape. Row-Level Security and session auth are still the isolation story — especially when service roles make everything “work.”
date: 2026-09-10
tag: Backend
keywords: Edge Functions, Supabase, RLS, multi-tenant, Deno, authentication, authorization
draft: false
---

Edge Functions feel like progress: ship a Deno handler next to the data, skip the always-on box, call it modern. They do not replace a security model. They amplify whichever one you actually have.

On multi-tenant stacks — Node or Deno, PostgreSQL, Supabase — the failure mode I keep seeing is the same: a service-role client “just for this function,” and RLS treated as optional decoration.

## Deploy topology ≠ trust boundary

An Edge Function can:

- Run close to users
- Cold-start awkwardly
- Hold secrets

It cannot decide, by itself, that tenant A’s documents stay out of tenant B’s chat. That decision lives in auth context + database policy + disciplined clients.

## Service role is break-glass

The service role bypasses RLS. It is the right tool for migrations and carefully reviewed admin jobs. It is the wrong default for “the AI chat function needs to read docs.”

Prefer:

1. Authenticate the user (JWT)
2. Open a DB client that runs *as that user*
3. Let RLS enforce `tenant_id` / membership
4. Fail closed when claims are missing

If the function must elevate, scope the elevation to one query with an explicit comment and an audit log — not a global client reused across handlers.

## Authorization belongs outside the LLM graph

LangChain and LangGraph orchestrate retrieval and tools. They should receive an already-scoped session. Never pass `tenant_id` as a model-controlled tool argument and hope the prompt behaves.

## Test the bypass path

Unit tests that only hit happy-path user clients will not catch a service-role leak. Add adversarial cases: wrong tenant JWT, expired session, function invoked with elevated client. Empty result is success. Data is failure.

Edge Functions are a packaging choice. RLS plus session-bound clients are the security model. Confuse them and you will ship a fast incident.
