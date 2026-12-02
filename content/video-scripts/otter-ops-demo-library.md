# Otter Ops Demo Library walkthrough — Writer edit

Audience: developers evaluating the Otter Ops demo from the Auth0 Demo Library.
Format: 2 minute horizontal walkthrough, then vertical cutdowns.
Status: Writer-edited draft for Video Producer QA and Michael approval.

## Writer notes

- This revision rewrites the narration in a calm, matter-of-fact voice after Michael's review. Avoid upbeat filler, hype, and lines written only to sound clever.
- The spoken horizontal track is about 260 words. The getting-started section leaves room for clicks, screen reads, and pauses.
- Exact Auth0 values stay in the getting-started guide instead of being read aloud as a long checklist.
- CORS is described as a browser-origin control, not authentication. The JWT authorizer is the identity and permission check.
- Writer verification on December 1, 2026: the live facts endpoint returned **200**, the tokenless roster call returned **401**, and the hosted API URL uses the REST `/prod` stage. Use the REST architecture diagram.
- Vertical versions must be recomposed for vertical video. Crop or zoom into the relevant portion of the screen. Do not center a horizontal recording inside a vertical canvas with empty space around it.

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

## Horizontal script

### 0:00-0:05 — Hook

[Open on Miso's successful snack response. The Request Log shows 200.]

This snack request succeeds because the token has the right permission.

### 0:05-0:17 — Public and protected routes

[Show Discover otter facts. Then show Call without token and the 401 response.]

Otter Ops has one public route. Anyone can discover otter facts.
The roster is protected. Without a token, API Gateway returns 401 before Lambda runs.

### 0:17-0:31 — Auth0 sign-in

[Show Ranger sign in. Use the email-password step only as needed. Do not show a password or access token.]

After Auth0 sign-in, the browser has an access token for the API.
It sends that token directly to API Gateway.
There is no Next.js proxy.

### 0:31-0:45 — Authorized demo

[Show Load the raft. Then select Feed a snack · crab on Miso's card.]

With a valid token, the roster loads.
The raft is Miso, Pebble, and Juniper.
The response includes the caller subject.
Feeding requires `feed:otters`.
Miso's crab succeeds after the gateway validates that scope.

### 0:45-0:56 — Permission failure

[Show the visitor sign-in and 403 feeding result from QA's verified recording.]

A visitor can sign in and load the roster.
Without `feed:otters`, feeding returns 403.
The sign-in is valid. The permission is missing.

### 0:56-1:08 — Security boundary

[Show the REST API architecture diagram. Emphasize the gateway boundary.]

That is the permission boundary.
CORS controls the browser origin. It does not authenticate the caller.
The JWT authorizer checks the token and scope before Lambda runs.

### 1:08-1:45 — Getting started

[Show the getting-started guide. Then show short on-screen setup cards for Auth0, local env, and deploy. Put `web/.env.local`, `infra/.env.local`, `npm ci`, and `npm run dev` on screen when they are mentioned.]

To try it, open the hosted demo.
Discover facts. Call without a token. Sign in. Load the raft. Feed Miso.

To run it yourself, clone the repo and follow the guide.
It covers the API audience, feeding permission, RBAC, application grant, test user, and web app settings.

Locally, copy both env examples, add your Auth0 values, install dependencies, and run `npm run dev`.
The local API verifies real Auth0 JWTs and calls the same Lambda handlers.

When local QA passes, deploy the CDK stack and repeat the hosted checks.

### 1:45-1:53 — HeyGen beat

[One HeyGen talking-head beat. Maximum 8 seconds. Use Michael's ElevenLabs voice line as the lip-sync source.]

The point of the demo is where rejection happens: at the gateway, before application code runs.

### 1:53-2:00 — Close

[Return to the Otter Ops title screen. End on the Demo Library URL.]

You can find Otter Ops in the Demo Library.
Little paws. Proper permissions.

## Vertical cutdowns

[Vertical framing requirement for every clip: recompose each shot for 9:16. Crop or zoom into the active card, button, response, architecture detail, or guide section. Use pan-and-scan when needed. Text that matters should be readable on a phone. Do not place the full horizontal recording in the middle of a vertical layout.]

### Clip 1 — Permission boundary, 38 seconds

[Open on the successful feeding response. Cut to the authorized roster load, then the visitor feeding failure. End on the REST diagram detail that shows rejection at the gateway.]

This snack request succeeds because the token has the right permission.

With a valid token, the roster loads. The raft is Miso, Pebble, and Juniper. With `feed:otters`, Miso's snack request succeeds.

A visitor can sign in and load the same roster. Without `feed:otters`, the same snack button returns 403.

The sign-in is valid. The permission is missing. API Gateway rejects the request before Lambda runs.

### Clip 2 — Tokenless 401, 32 seconds

[Open on the public facts result. Cut tightly to the tokenless roster call and 401 response, then the signed-in roster load. End on the gateway detail in the REST diagram.]

The facts route is public. Anyone can use it.

The roster is protected. Call it without a token and API Gateway returns 401.

After Auth0 sign-in, the browser sends the access token directly to the gateway. The roster loads.

The rejected request never reached Lambda.

### Clip 3 — Getting started, 45 seconds

[Use close crops of the hosted demo path, the getting-started guide, both env filenames, the local command, and the deploy step. Show one action at a time.]

Start with the hosted demo. Discover facts. Call without a token. Sign in. Load the raft. Feed Miso.

Then clone the repository and follow the getting-started guide. It covers the Auth0 audience, the feeding permission, RBAC, the application grant, the test user, and the web app settings.

For local development, copy both environment examples, add your Auth0 values, install dependencies, and run `npm run dev`.

When local QA passes, deploy the CDK stack and repeat the hosted checks.

## Production notes

- Use QA's verified recordings because the Auth0 app was intentionally reset after QA.
- Do not show access tokens, passwords, client secrets, or real credential values.
- Blur or crop test-account email addresses when they appear in Auth0 sign-in footage.
- Use the REST architecture diagram for the hosted demo.
- Read `feed:otters` as "feed colon otters."
- Enable the platform AI-generated or altered-content label if this is published with the cloned voice or HeyGen avatar.
