---
title: Agent Workflows Need Kill Switches
description: LangGraph loops are powerful until they are expensive, stuck, or wrong with confidence. Production agents need budgets, timeouts, and a human gate — not vibes.
date: 2026-11-04
tag: AI
keywords: LangGraph, agents, tool calling, agentic workflows, production AI, kill switch
draft: false
---

An agentic workflow is a state machine with a language model choosing the next edge. That is useful. It is also a retry storm waiting for a missing `max_steps`.

I like LangGraph for control flow — retrieve, tool, answer, branch. I do not like graphs that can spin until the invoice arrives.

## Budget everything that can grow

For every production graph, pin:

- **Step cap** — hard stop after N node visits
- **Tool cap** — max side-effecting calls per run
- **Token / cost budget** — abort before the model “thinks harder”
- **Wall-clock timeout** — user-facing deadlines beat perfect answers

When any budget trips, return a structured partial: what ran, what failed, what the user can retry. Silent hangs train people to refresh and double-charge tools.

## Kill switches are product features

Operators need a switch that does not require a redeploy:

- Disable a tool class (writes off, reads on)
- Pin a safer prompt / model
- Force “ask human” on high-risk nodes

If the only kill switch is “turn off the feature flag for the whole chat,” you will hesitate — and the agent will keep spending.

## Human gates on irreversible edges

Tool contracts already separate read vs write vs irreversible. Wire irreversible nodes to confirmation when the blast radius is user-visible money, deletes, or cross-tenant admin. The model can propose; the product can require a click.

## Observe the path, not just the answer

Log node sequence, tool args (redacted), budget remaining, and terminate reason (`completed`, `step_limit`, `timeout`, `user_abort`). Eval harnesses should include “does it stop?” cases, not only “does it answer beautifully?”

Agentic demos celebrate autonomy. Production celebrates containment. Give the graph a spine — and a kill switch you will actually flip at 2 a.m.
