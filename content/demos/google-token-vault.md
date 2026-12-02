---
title: Google Token Vault (Orbit)
oneLiner: A chat agent that reads Google Calendar and drafts Gmail using Google tokens managed by Auth0 Token Vault.
topics:
  - ai-agents
  - token-vault
author:
  name: Michael Liendo
  github: mtliendo
repo: https://github.com/focusOtter/google-token-vault
video: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/63cdf545-14bc-4e52-9d04-0bd23c347345.mp4
resources:
  - title: Vertical clip — Connect before Calendar
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/179b9214-63c7-48ed-918b-9121b728956c.mp4
  - title: Vertical clip — Drafts not sent
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/e7866ef5-9287-428a-b2b0-b058b6f20a64.mp4
  - title: Vertical clip — Run it yourself
    url: https://database.blotato.io/storage/v1/object/public/public_media/2eb59ffd-1eac-4625-852b-735ac4ad76c5/53f697d9-7354-445b-9864-428b9163a1c7.mp4
timeToStandUp: 1–2 hours
auth0Requirements:
  - Regular Web Application with Authorization Code, Refresh Token, and Token Vault grants
  - Google social connection with Authentication and Connected Accounts for Token Vault and Offline Access
  - My Account API user-delegated create:me:connected_accounts permission and application MRRT policy
otherRequirements:
  - Google Cloud OAuth web client with Calendar and Gmail APIs enabled
  - Google consent scopes calendar.events.readonly and gmail.compose; approved test user while in Testing
  - Neon Postgres and Drizzle for user-scoped conversation history
  - Vercel AI Gateway access; API key locally or Vercel OIDC when deployed
talkTrack:
  - Ask about the week, then show the Google consent popup when a connected account or scope is missing.
  - Auth0 Token Vault supplies provider tokens to server-side tools, not to the model or chat history.
  - Create a draft and review it in Gmail. The app cannot send mail, although Google's gmail.compose scope permits sending.
  - This is interactive Connected Accounts consent, not CIBA or asynchronous approval.
seenAt: []
seeAlso:
architecture: docs/architecture.svg
stack:
  - Next.js
  - Auth0
  - Vercel AI SDK
  - Vercel AI Gateway
  - Neon
  - Drizzle
---

## experience

Orbit is a conversational assistant for two everyday tasks: read your Google Calendar and prepare a Gmail draft. Sign in, ask “What's on my calendar this week?”, and connect Google when prompted. After consent, the interrupted tool resumes without making you repeat the request.

Give Orbit a recipient, subject, and message to create an email draft, then review it in Gmail. There is no send tool, calendar write, CIBA, or background approval flow. Google access tokens stay in the server-side tool context; the assistant receives tool results, not credentials.

Past conversations reopen from a user-scoped history sidebar. The preview image is the app's generated Open Graph artwork, not an authenticated chat screenshot.

## setup

1. Clone [focusOtter/google-token-vault](https://github.com/focusOtter/google-token-vault) and use the `main` branch. Use Node LTS and `pnpm install`.
2. Follow the repository README to create a confidential Auth0 application, enable the Token Vault grant, and configure the My Account API user-delegated permission and MRRT policy. Add exact local and deployed callback, logout, and origin URLs.
3. Enable Calendar and Gmail APIs in Google Cloud. Create your own OAuth web client using the Auth0 connection's `/login/callback` redirect, configure the two Google scopes, and add your Google account as a test user if the consent screen is in Testing.
4. Configure a Google connection for authentication and Connected Accounts with Offline Access. Set `AUTH0_GOOGLE_CONNECTION` to its name; the default is `google-oauth2`.
5. Copy `.env.example` to `.env.local`, fill the Auth0, Neon, and local AI Gateway settings, then load those variables into your shell before running `pnpm db:migrate`. Run `pnpm dev`.
6. Sign in, allow the Google consent popup, ask for calendar events, and create a draft. Verify the draft in Gmail; nothing is sent automatically.

While your Google consent screen is in Testing, only approved test users can connect, and tokens can expire. Production Gmail permissions may require verification. Retrying a completed draft request can create another draft.
