---
title: Hasura for Domain Validation
description: GraphQL is not only a frontend convenience. Paired with a Go compliance engine, Hasura becomes the typed read path that feeds rules — and surfaces failures in real time.
date: 2026-10-16
tag: Backend
keywords: Hasura, GraphQL, Go, compliance, validation engine, ROA, domain logic
draft: false
---

Compliance platforms fail when business rules live only in slide decks or in a UI that “looks red.” The Regenerative Organic Alliance work taught me the opposite shape: a Go engine owns the rules; GraphQL/Hasura owns the factual graph those rules query.

## Split write-of-truth from rule-of-truth

Certificates, sites, shipments, and windows are data. “Does this shipment date sit inside every applicable scope certificate?” is a rule. Mixing them into one Hasura action blob is how you get untestable GraphQL.

Pattern that held:

- **Hasura** exposes normalized entities and relationships the UI and engine both need
- **Go service** loads the candidate graph, runs multi-certificate / multi-site validation, returns structured errors
- **React** renders those errors immediately — no second interpretation layer

Hasura is the read model. The engine is the judge.

## Extend the graph for the engine, not the demo

When validation needed new joins, we extended GraphQL queries deliberately — fields the engine could trust, not drive-by UI conveniences. Schema changes become part of the compliance contract: if the query shape drifts, tests fail before a bad shipment ships.

## Errors are a product API

A boolean `valid: false` is useless on a multi-site certificate case. Return machine-readable reasons the Ant Design UI can pin to rows: which certificate, which window, which date. Humans debug faster; future automation can consume the same payload.

## Test both sides

- Go unit tests for rule matrices (Vitest/Go test for the surfaces that wrap them)
- Query tests that freeze the Hasura document the engine expects

If only the UI is tested, you will “fix” compliance theater.

GraphQL without a domain engine is a form over tables. A domain engine without a typed graph invents its own half-broken ORM. Use Hasura for the first; keep Go for the second.
