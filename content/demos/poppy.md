---
title: "Poppy: Otter Outfitters and Otter Library"
oneLiner: Let a personal agent browse a shop or library, then approve exactly what it can do on your behalf.
topics:
  - ai-agents
  - human-in-the-loop
author:
  name: Michael Liendo
  github: mtliendo
repo: https://github.com/focusOtter/poppy-otter-outfitters
video: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/b52a0a79-658b-4577-b812-711e191e7be7.mp4
resources:
  - title: Vertical clip — The problem Poppy solves
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/97b461b2-5cf3-43ea-bc10-b0e2985d15e2.mp4
  - title: Vertical clip — Approval before checkout
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/9f081f90-2446-41a7-b126-ed6dcaea9783.mp4
  - title: Vertical clip — Auth0 setup
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/24aef192-0f24-4f27-9b1f-5149db34d7aa.mp4
auth0Requirements:
  - Auth0 Personal Agents beta on the poppy-liendo tenant
  - Auth0 customer sign-in, scoped API, and a plain CIMD client for the agent
otherRequirements:
  - Node.js 22 or newer
  - Vercel AI Gateway for the model-backed agent (the local tests use a mock model)
relatedRepos:
  - label: Otter Library
    url: https://github.com/focusOtter/otter-library
architecture: docs/assets/otter-architecture.svg
stack:
  - Next.js
  - Express
  - Auth0
  - AI SDK
  - Neon Postgres
---

## experience

Otter Outfitters is a sample store built with **Poppy, the Personal Agent Protocol**. A shopping agent can browse the public catalog before sign-in. It needs the customer's approval to add items to the cart, and another approval to place a simulated order. The activity screen distinguishes the agent's actions from the customer's. No payment is charged and nothing ships.

Otter Library demonstrates the same pattern with fewer moving parts: the agent browses a public shelf, but placing a hold requires reader sign-in and consent. The architecture diagram shows the Outfitters flow; see the [Library architecture](https://github.com/focusOtter/otter-library#architecture) for the smaller variant.

## setup

1. Use the **poppy-liendo** tenant for this demo. Follow the [Auth0 setup runbook](https://github.com/focusOtter/poppy-otter-outfitters/blob/main/docs/auth0-plain-cimd.md) to configure the storefront, API, and agent client.
2. Run the [Outfitters agent](https://github.com/focusOtter/poppy-otter-outfitters/tree/main/apps/agent). Ask it to find gear, approve the cart and order scopes as prompted, and compare the two activity lanes.
3. For the smaller example, follow the [Otter Library walkthrough](https://github.com/focusOtter/otter-library#run-the-poppy-journey) and approve a test hold.
