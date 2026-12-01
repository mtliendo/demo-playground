---
title: Phaser Tag Game (FGA)
oneLiner: Scan a QR code, turn your phone into a controller, and watch Auth0 Fine-Grained Authorization apply the host's rule changes mid-round.
topics:
  - events
  - roles
author:
  name: Michael Liendo
  github: mtliendo
repo: https://github.com/mtliendo/phaser-colyseus-tag-booth
auth0Requirements:
  - Auth0 SPA and API for player sign-in in Auth0 mode
  - Auth0 FGA store and store credentials to test hosted authorization
otherRequirements:
  - Node.js 22 or newer and pnpm 10
  - A laptop for the host screen and phones for players
stack:
  - Phaser
  - Colyseus
  - Vite
  - Auth0 FGA
---

## experience

The host opens the arena on a laptop. Players scan the room's QR code and use their phones as controllers. Whoever spends the least time as “it” wins.

Colyseus owns the game state and runs movement and collision checks. Auth0 FGA decides whether the player who is “it” can tag another player. The host can disable tagging, prevent tag-backs, or shield a player mid-round by changing authorization relationships; movement itself never calls FGA.

## setup

1. Clone the booth repo, install dependencies with `pnpm install`, and create the client and server env files from their examples.
2. Follow the README's Auth0 and FGA configuration, then run `pnpm dev` to start the Vite client and Colyseus server. The app can evaluate the same rules locally if no FGA store is configured.
3. Open `/host`, join from a phone using the QR code, and try toggling **No tag-backs** or shielding a player during a round.
