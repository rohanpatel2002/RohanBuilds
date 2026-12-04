---
title: LoRA Fine-Tuning Is a Product Decision
description: Adapters feel cheap compared to training from scratch. Owning a fine-tune still means data contracts, evals, and a rollback path — not just a PEFT script.
date: 2026-08-05
tag: AI
keywords: LoRA, QLoRA, PEFT, fine-tuning, Hugging Face, production AI
draft: false
---

Prompting is the default for a reason. Fine-tuning is what you reach for when the product keeps asking the base model to *be someone else* and the prompt cannot hold the persona, schema, or domain without leaking tokens and inconsistency.

LoRA, QLoRA, and PEFT make adapters feel affordable. They do not make the *product* decision free.

## When prompting is still enough

- Tone and light formatting
- Few-shot patterns that fit in context
- Tasks where retrieval already supplies the facts

If your failure mode is “wrong document retrieved,” fine-tuning will not save you. Fix the index.

## When an adapter earns its keep

I consider fine-tuning when three things are true:

1. **Stable behavior** the prompt keeps drifting on — structured outputs, domain jargon, refusal style
2. **Enough labeled examples** to freeze into a train/eval split (not a Slack dump)
3. **A clear owner** for data freshness, eval regressions, and “which adapter is in prod?”

Without those, you are collecting GPU receipts for a demo.

## Treat the dataset like an API

Every row is a contract: input the product will see, output the product will accept. Deduplicate. Strip PII. Version the set. A LoRA trained on last quarter’s ticket language will quietly rot while the product moves on.

QLoRA is how I keep experiments on a single box. It is not permission to skip validation. Quantization changes failure modes; your eval harness should catch them.

## Ship the adapter like code

- Pin base model + adapter commit
- Score against a fixed eval set before promote
- Keep the previous adapter for instant rollback
- Log which adapter served each request

Fine-tuning without ops is just prompt engineering with a longer feedback loop. Adapters are product surface area — own them like one.
