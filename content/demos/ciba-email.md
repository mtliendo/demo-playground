---
title: Simple CIBA Example
oneLiner: The smallest possible Auth0 CIBA-over-email loop — log in, type a binding message, approve from your inbox.
topics:
  - ciba
  - human-in-the-loop
author:
  name: Michael Liendo
  github: mtliendo
repo: https://github.com/mtliendo/ciba-email
video: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/4a4aa808-2725-47be-823c-d018ea615561.mp4
resources:
  - title: Auth0 Docs — Client-Initiated Backchannel Authentication Flow
    url: https://auth0.com/docs/get-started/authentication-and-authorization-flow/client-initiated-backchannel-authentication-flow
  - title: Vertical clip — Approval boundary
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/2e68db96-89f0-4775-9f29-2e2a4b2c7211.mp4
  - title: Vertical clip — Decline writes nothing
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/064aed0e-9ea0-48c0-8575-310d0bbb3847.mp4
  - title: Vertical clip — Run it yourself
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/13c367e0-f4fa-45c2-b4ca-b72a6ade469c.mp4
timeToStandUp: 20–30 minutes
auth0Requirements:
  - Confidential Regular Web Application (client secret)
  - CIBA grant enabled with the email notification channel
  - requested_expiry of 301–259200 seconds (this demo uses 600) so Auth0 chooses email, not Guardian
  - Authorizing user must have a verified email
  - Not available on the Free plan — Essentials plus the Auth0 for AI Agents add-on, or confirm CIBA email on your trial
otherRequirements:
  - Next.js and the Auth0 Next.js SDK
  - Google social connection with Token Vault enabled (Google Calendar scope)
talkTrack:
  - This is the teaching grant, not a product. One button. One email. When they Accept, Token Vault writes the event to Google Calendar.
  - login_hint is iss_sub, not a raw email. binding_message is required, 64 characters, no spaces.
  - Send Hero Shield after this if they need to see CIBA in a room with a board and a calendar.
seenAt: []
seeAlso:
  - hero-shield
architecture: docs/architecture.svg
stack:
  - Next.js
  - Auth0
  - Token Vault
  - Google Calendar
---

## experience

Learning demo, not a product. You log in, type a binding message, click one button. The app `POST`s `/bc-authorize`. Auth0 emails the authorizing user. They Accept. The app polls `/oauth/token` with the CIBA grant until tokens return.

Use this when someone says “show me CIBA” and you do not want to stand up insurance, an AI agent, or a live board. The approved draft becomes one event on your Google Calendar through Token Vault.

## setup

1. Clone [mtliendo/ciba-email](https://github.com/mtliendo/ciba-email) and install.
2. Create a Regular Web Application. Callback `http://localhost:3000/auth/callback`.
3. Application settings: enable **Client Initiated Backchannel Authentication** and select **email**.
4. Copy env vars. This demo authorizes a configured `iss_sub` (or the session `sub` if you log in as that user). Set `AUTH0_CIBA_SUB` if you are not that user.
5. Binding messages: letters, numbers, and `+-_.,:#` only. The app turns spaces into hyphens. Max 64 characters.

Leave the default Auth0 email provider for local demos. Customize **Branding → Email Templates → Asynchronous Approval** only if you are taking this near a customer screen.

Pricing notes live in the repo README. You only need one paid tenant, which you can reuse for Hero Shield.
