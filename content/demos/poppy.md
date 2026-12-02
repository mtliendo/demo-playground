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
video: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/e0a86cbe-9304-4d6b-a92f-63a65eb32f5a.mp4
resources:
  - title: Vertical clip — The problem Poppy solves
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/ecbb9d33-de12-4bbf-ae35-464da296f17d.mp4
  - title: Vertical clip — Approval before checkout
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/6ec74289-ab19-45d1-a968-431019caaf07.mp4
  - title: Vertical clip — Auth0 setup
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/72a3bef8-629e-4105-845c-97f9e079174b.mp4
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
