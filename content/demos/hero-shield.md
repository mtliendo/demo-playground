---
title: Hero Shield
oneLiner: Superhero car insurance — file a claim by talking to an agent, and confirm cancellation by CIBA email.
topics:
  - ai-agents
  - ciba
  - token-vault
  - human-in-the-loop
author:
  name: Michael Liendo
  github: mtliendo
repo: https://github.com/mtliendo/insurance-demo-new
video: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/488c8a43-29af-47ed-be66-8d816291c77f.mp4
resources:
  - title: Vertical clip — File a claim
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/0ace08c3-8851-4c49-ad07-bf37e0d0c61c.mp4
  - title: Vertical clip — Email approval
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/5fd5bee4-7ee7-445d-901a-2058443f261a.mp4
  - title: Vertical clip — Run the demo
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/f08cbf31-c5bf-48bf-a7c6-2fed384ea1c8.mp4
timeToStandUp: 1–2 hours
auth0Requirements:
  - Regular Web Application (client secret required — not a SPA)
  - Paid tenant with the Auth0 for AI Agents add-on
  - CIBA enabled with the email channel (requested_expiry=301)
  - Token Vault with a Google connection for the host calendar
  - The signed-in user needs a verified email address to approve a cancellation
otherRequirements:
  - Neon Postgres
  - Anthropic API key
  - Node 22+ and pnpm
talkTrack:
  - The host files a Hulk-smashed Honda claim in chat. Confirming submission marks it approved without CIBA.
  - 'Ask “cancel my claim” in chat: Auth0 emails the signed-in user, and the claim is cancelled only if they accept.'
  - Separately, the host can ask the agent to schedule an event on Google Calendar through Token Vault, without storing a refresh token in the app’s database.
seenAt: []
seeAlso:
  - ciba-email
architecture: docs/architecture.png
stack:
  - Next.js 16
  - Auth0
  - Neon
  - Anthropic
---

## experience

A conference-demo insurance desk. Sign in through Universal Login and file a claim by talking to an AI agent (white 2006 Honda Pilot, Hulk-smashed). Confirming submission marks the claim approved without CIBA. Ask the agent to cancel the claim and Auth0 sends a CIBA approval email to the signed-in user. Accepting cancels the claim; declining or letting the request expire leaves it unchanged. Separately, the host can give the agent a date and time to add an event to the host’s Google Calendar through Token Vault.

This is the stage script. If you only need to teach the grant, start with [Simple CIBA Example](/demos/ciba-email).

## setup

Setup lives in [SETUP.md](https://github.com/mtliendo/insurance-demo-new/blob/main/SETUP.md). Condensed:

1. `pnpm install` and copy `.env.example` to `.env.local`.
2. Create a **Regular Web Application**. Callback `http://localhost:3000/auth/callback`. You need a client secret.
3. Enable CIBA on that app and select the **email** channel. The cancellation request uses `requested_expiry=301` so Auth0 picks email, not Guardian push (≤300 seconds).
4. Enable Token Vault and connect Google in `/settings` for the host calendar. This is separate from cancellation and isn’t required to send the CIBA email.
5. Provision Neon and run the schema migration. Add an Anthropic API key.
6. Restart `pnpm dev`. Sign in with a **verified** email, file a claim, then ask the agent to cancel it and accept the CIBA email.

CIBA is not on the Free plan. Reuse one paid demo tenant across later CIBA apps.
