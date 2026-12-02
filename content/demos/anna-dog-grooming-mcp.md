---
title: "Anna's Dog Grooming Workshop: Secure MCP"
oneLiner: Connect the salon's MCP server to MCP Playground and test delegated bookings from an agent harness like Devin.
topics:
  - ai-agents
  - jwt
author:
  name: Michael Liendo
  github: mtliendo
repo: https://github.com/mtliendo/anna-dog-grooming-workshop/tree/phase-3-mcp
video: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/69e04868-0ca5-42ee-8b98-8643c4a1fbae.mp4
resources:
  - title: Vertical clip — From web app to MCP server
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/d073fdb5-af6a-4117-8686-e943971d86b2.mp4
  - title: Vertical clip — Consent before the agent books
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/ca9eda67-4e1f-4589-8af8-3a030700c201.mp4
  - title: Vertical clip — Test locally, then use Devin
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/2f321b50-23ff-402a-8d1c-702a0b709cf1.mp4
auth0Requirements:
  - Auth0 API for the MCP endpoint with Dynamic Client Registration
  - bookings:read and bookings:write scopes
otherRequirements:
  - Node.js 24 LTS (24.22.1 or newer for the pinned MCP Inspector)
  - An OAuth-capable Streamable HTTP MCP client
  - A reachable HTTPS endpoint for cloud clients like Devin (the hosted setup uses Neon Postgres)
seeAlso:
  - anna-dog-grooming-workshop
stack:
  - Next.js
  - Auth0
  - MCP
  - SQLite locally / Neon Postgres when hosted
---

## experience

Phase 3 gives the salon a secure MCP server. A customer signs in and consents through Auth0 rather than pasting a shared key into an agent. The server verifies the access token, checks the scope for each tool, and only reads or changes records belonging to that token's customer.

Test the tools directly first, then try the same workflow from an agent. For example, list your dogs, ask the agent to book an appointment, then check that the visit appears under the same customer in the salon.

## setup

1. Run the [Phase 3 branch](https://github.com/mtliendo/anna-dog-grooming-workshop/tree/phase-3-mcp) and configure the Auth0 API, OAuth client registration, and booking scopes as documented.
2. In an OAuth-capable MCP Playground, connect to the server over **Streamable HTTP**. The repo's local option is MCP Inspector: run `npm run inspector` and connect to `http://localhost:3000/mcp`. Sign in and consent, then test `list_dogs` and `book_appointment`.
3. For a cloud harness, use a reachable HTTPS deployment. In Devin, add that deployment's `/mcp` URL under **Customize → MCPs**, complete Auth0 consent, then ask Devin to list your dogs and book a test visit.
