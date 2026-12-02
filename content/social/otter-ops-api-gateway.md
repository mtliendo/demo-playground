# Otter Ops API Gateway distribution copy — Writer revision

Source article: [Protecting an API Gateway REST API with Auth0 (and Otters)](https://focusotter.com/articles/api-gateway-rest-jwt-authorizers)
Demo repo: [focusOtter/auth0-api-gateway-otters](https://github.com/focusOtter/auth0-api-gateway-otters)
Status: draft for Michael approval. Nothing is posted or scheduled.

Writer notes:

- This revision uses the calm, matter-of-fact tone Michael asked for.
- Miso, Pebble, and Juniper are introduced by name.
- The copy does not claim the local teaching stand-in is AWS API Gateway.
- Short-form video slots assume Video Producer's revised 9:16 crop/zoom cut.

## X (@focusotter), thread, 5 posts

**1/5** · media: cover-river.png

```text
Anyone should be able to look up an otter fact.
Feeding Miso, Pebble, or Juniper is a different permission.

I rebuilt Otter Ops with @auth0 and @awscloud API Gateway REST JWT authorization. No custom Lambda authorizer. 🧵
```

**2/5** · media: jwt-rest-api.png

```text
Three routes, three rules:

GET /otters/facts → anyone
GET /otters → valid access token
POST /otters/{id}/snacks → valid token + feed:otters

Rejected requests stop at the gateway before Lambda runs.
```

**3/5** · media: none

```text
The CDK REST construct does not expose JwtConfiguration yet.

The stack uses a CloudFormation property override for RS256, the Auth0 issuer, and the API audience.
```

**4/5** · media: browser-origins.png

```text
Details that matter:

• The issuer includes the trailing slash
• The audience is the API identifier, not the client ID
• Send the access token, not the ID token
• CORS does not authenticate callers. The JWT authorizer does.
```

**5/5** · media: none

```text
Walkthrough: https://focusotter.com/articles/api-gateway-rest-jwt-authorizers
Repo: https://github.com/focusOtter/auth0-api-gateway-otters

Are you still using a Lambda authorizer for REST APIs?
```

## LinkedIn (Michael Liendo)

Media: jwt-rest-api.png

```text
Amazon API Gateway REST APIs can now validate JWTs without a custom Lambda authorizer. I rebuilt my Otter Ops demo to try that path.

Otter Ops is a small Next.js app. Miso, Pebble, and Juniper are the otters in the roster. Anyone can read otter facts. A signed-in user can load the roster. Only a user with the feed:otters permission can feed Miso, and API Gateway rejects unauthorized requests before Lambda runs.

The walkthrough covers the Auth0 API and RBAC setup, the application grant, the CDK override for JwtConfiguration, and the CORS details that affect browser calls.

Thanks to the Amazon API Gateway team for shipping the REST JWT authorizer, and to Auth0 for the token side of the demo.

Article: https://focusotter.com/articles/api-gateway-rest-jwt-authorizers
Repo: https://github.com/focusOtter/auth0-api-gateway-otters
```

## YouTube (@focus_otter), Short

Media: revised vertical 9:16 Otter Ops clip from Video Producer.

Title:

```text
Protect an API Gateway REST API with Auth0 JWTs
```

Description:

```text
API Gateway REST APIs can now validate Auth0 JWTs without a custom Lambda authorizer. In Otter Ops, anyone can read facts, signed-in users can see Miso, Pebble, and Juniper, and only users with feed:otters can feed Miso.

Article: https://focusotter.com/articles/api-gateway-rest-jwt-authorizers
Repo: https://github.com/focusOtter/auth0-api-gateway-otters
```

## Instagram (focus_otter), Reel

Media: revised vertical 9:16 Otter Ops clip from Video Producer.

Caption:

```text
Anyone should be able to look up an otter fact. Feeding one is a different permission.

In Otter Ops, Miso, Pebble, and Juniper live behind an Auth0 sign-in. The roster needs a valid access token. Feeding Miso needs feed:otters. API Gateway checks the token and scope before Lambda runs.

I rebuilt the demo with a REST JWT authorizer instead of a custom Lambda authorizer. Walkthrough and repo are in the first comment.

Happy Coding 🦦

#auth0 #aws #webdev
```

First comment:

```text
Article: https://focusotter.com/articles/api-gateway-rest-jwt-authorizers
Repo: https://github.com/focusOtter/auth0-api-gateway-otters
```

## TikTok (@focus.otter)

Media: revised vertical 9:16 Otter Ops clip from Video Producer.

Caption:

```text
Miso, Pebble, and Juniper are behind Auth0. Feeding Miso needs feed:otters. API Gateway checks it first 🦦 #auth0 #aws
```

## Facebook (Michael Liendo)

Media: cover-river.png

```text
Anyone should be able to look up an otter fact. Feeding Miso, Pebble, or Juniper is a different permission.

I rebuilt my Otter Ops demo with Auth0 and Amazon API Gateway REST JWT authorization. A Next.js app signs people in, the browser calls the API directly, and the gateway checks the token and scope before Lambda runs.

Walkthrough and repo in the first comment.
```

First comment:

```text
Article: https://focusotter.com/articles/api-gateway-rest-jwt-authorizers
Repo: https://github.com/focusOtter/auth0-api-gateway-otters
```
