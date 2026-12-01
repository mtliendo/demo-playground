---
title: "Anna's Dog Grooming Workshop: Sign-in and Token Vault"
oneLiner: Sign customers in to a grooming salon, then let them add appointment reminders to their own Google Calendar without storing Google tokens in the app.
topics:
  - token-vault
author:
  name: Michael Liendo
  github: mtliendo
repo: https://github.com/mtliendo/anna-dog-grooming-workshop/tree/phase-2-calendar
timeToStandUp: About 1 hour for the workshop
auth0Requirements:
  - Regular Web Application with Universal Login
  - Google social connection with Connected Accounts, Token Vault, and Offline Access
otherRequirements:
  - Node.js 24 LTS and npm
  - Google Cloud OAuth client with Google Calendar API enabled
seeAlso:
  - anna-dog-grooming-mcp
  - google-token-vault
stack:
  - Next.js
  - Auth0
  - SQLite
  - Google Calendar
---

## experience

In Phase 1, customers sign in through Auth0 Universal Login and manage their own dogs and grooming visits. The salon keeps each customer's records separate using their Auth0 user ID.

Phase 2 adds **Connect Google Calendar** as a separate consent step. When the customer adds a reminder, the app gets a short-lived Google access token from Auth0 Token Vault and creates the calendar event. SQLite stores the event ID and link, not a Google refresh token.

## setup

1. Start on [Phase 1 (`main`)](https://github.com/mtliendo/anna-dog-grooming-workshop/tree/main). Follow the README to run the salon locally, configure Universal Login, and book a visit.
2. Switch to [Phase 2](https://github.com/mtliendo/anna-dog-grooming-workshop/tree/phase-2-calendar). Follow its README to configure your own Google OAuth app, Calendar API, and Auth0 Connected Accounts.
3. Connect Google Calendar from the salon and add a reminder to an appointment. Use the appointment's calendar link to confirm it landed in the right account.
