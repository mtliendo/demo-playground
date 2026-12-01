# Otter Ops Demo Library walkthrough — Writer edit

Audience: developers evaluating the Otter Ops demo from the Auth0 Demo Library.
Format: 2 minute horizontal walkthrough, then vertical cutdowns.
Status: Writer-edited draft for Video Producer QA and Michael approval.

## Writer notes

- The original spoken track was about 342 words, with 152 words packed into the 37-second getting-started section. This edit is about 250 words and leaves more room for clicks, screen reads, and pauses.
- The technical path is intact. Exact Auth0 values stay in the getting-started guide instead of being read aloud as a long checklist.
- CORS is described as a browser-origin control, not authentication. The JWT authorizer is the identity and permission check.
- Writer verification on December 1, 2026: the live facts endpoint returned **200**, the tokenless roster call returned **401**, and the hosted API URL uses the REST `/prod` stage. Use the REST architecture diagram.

## At a glance

| Time | Part | What is on screen | Who is talking |
| --- | --- | --- | --- |
| 0:00-0:05 | Hook | Feeding succeeds; Request Log shows 200 | Voiceover |
| 0:05-0:17 | Public and protected routes | Facts return 200; tokenless roster call returns 401 | Voiceover |
| 0:17-0:31 | Auth0 sign-in | Ranger sign-in flow and return to the app | Voiceover |
| 0:31-0:45 | Authorized demo | Load the raft, then feed Miso a crab | Voiceover |
| 0:45-0:56 | Permission failure | Visitor can load the roster but feeding returns 403 | Voiceover |
| 0:56-1:08 | Security boundary | REST architecture diagram; gateway rejects before Lambda | Voiceover |
| 1:08-1:45 | Getting started | Guide, env files, local command, deploy path | Voiceover |
| 1:45-1:53 | Why it matters | One HeyGen talking-head beat, maximum 8 seconds | Michael avatar |
| 1:53-2:00 | Close | Otter Ops title and Demo Library URL | Voiceover |

## Script

### 0:00-0:05 — Hook

[Open on Miso's successful snack response. The Request Log shows 200.]

This is the good stuff: a permission boundary that actually works.

### 0:05-0:17 — Public and protected routes

[Show Discover otter facts. Then show Call without token and the 401 response.]

Otter Ops starts public. Anyone can discover otter facts.
The roster is different. No token? API Gateway returns 401 before Lambda runs.

### 0:17-0:31 — Auth0 sign-in

[Show Ranger sign in. Use the email-password step only as needed. Do not show a password or access token.]

Auth0 sign-in gives the browser an access token.
The browser sends it straight to API Gateway.
No Next.js proxy sits in the middle.

### 0:31-0:45 — Authorized demo

[Show Load the raft. Then select Feed a snack · crab on Miso's card.]

With a valid token, the raft loads.
Miso, Pebble, and Juniper appear with the caller subject.
Feeding needs one more thing: `feed:otters`.
Miso gets the crab only after the gateway validates it.

### 0:45-0:56 — Permission failure

[Show the visitor sign-in and 403 feeding result from QA's verified recording.]

A signed-in visitor can still load the roster.
Without `feed:otters`, feeding returns 403.
Same app. Same button. Different permission.

### 0:56-1:08 — Security boundary

[Show the REST API architecture diagram. Emphasize the gateway boundary.]

That is the boundary.
CORS is the browser-origin check. It is not authentication.
The JWT authorizer decides who gets through. Rejected requests never reach Lambda.

### 1:08-1:45 — Getting started

[Show the getting-started guide. Then show short on-screen setup cards for Auth0, local env, and deploy. Put `web/.env.local`, `infra/.env.local`, `npm ci`, and `npm run dev` on screen when they are mentioned.]

Start with the hosted demo.
Discover facts. Call without a token. Sign in. Load the raft. Feed Miso.

Then clone the repo and follow the guide.
It covers the Auth0 audience, the `feed:otters` permission, RBAC, the application grant, the test user, and the web app setup.

For local development, copy both env examples, add your Auth0 values, install dependencies, and run `npm run dev`.
The local API verifies real Auth0 JWTs and calls the same Lambda handlers.

When local QA passes, deploy the CDK stack and repeat the hosted checks.

### 1:45-1:53 — HeyGen beat

[One HeyGen talking-head beat. Maximum 8 seconds. Use Michael's ElevenLabs voice line as the lip-sync source.]

The important part is where rejection happens: at the gateway, before your code runs.

### 1:53-2:00 — Close

[Return to the Otter Ops title screen. End on the Demo Library URL.]

Otter Ops is ready in the Demo Library.
Little paws. Proper permissions.

## Vertical cutdowns

### Clip 1 — Permission boundary, 38 seconds

Use 0:00-0:05, 0:05-0:17, 0:31-0:56, and the HeyGen line.
Hook line: This is the good stuff: a permission boundary that actually works.

### Clip 2 — Tokenless 401, 32 seconds

Use the public facts route, the tokenless roster call, then the authorized roster load.
Hook line: This button is supposed to fail.

### Clip 3 — Getting started, 45 seconds

Use the hosted acceptance path and the local setup overview.
Hook line: You can test this whole Auth0 boundary yourself.

## Production notes

- Use QA's verified recordings because the Auth0 app was intentionally reset after QA.
- Do not show access tokens, passwords, client secrets, or real credential values.
- Blur or crop test-account email addresses when they appear in Auth0 sign-in footage.
- Use the REST architecture diagram for the hosted demo.
- Read `feed:otters` as "feed colon otters."
- Enable the platform AI-generated or altered-content label if this is published with the cloned voice or HeyGen avatar.
