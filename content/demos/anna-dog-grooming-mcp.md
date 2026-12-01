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
