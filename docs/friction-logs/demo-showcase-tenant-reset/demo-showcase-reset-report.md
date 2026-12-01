# Demo Showcase Auth0 Tenant Reset Report

Tenant: `demo-showcase.us.auth0.com`
Method: Aside in Michael's signed-in browser (`Michaels-MacBook-Pro-4.local`) for all Auth0 deletions and resets; Auth0 CLI + Vercel MCP read-only for inventory and verification.

## 1. Applications

### Kept (2 user apps + 1 system global client)
- **Demo Showcase** (`XJiA4pLJwRgwTPcsCTRIfxc50zwtEaYE`, Regular Web Application)
- **Devin CLI** (`z223zQwjVuKLj1QfLUyHC2pugjeofWO2`, Machine-to-Machine)
- *(System, non-deletable, hidden from Dashboard UI)* **All Applications** (`jrVQsDwymxSMupZIJdkQVdrBKcG1Xa9v`, `global: true`)

### Deleted (36 apps)
1. Agentic Arcade (`LpPjMD40saWkWkAmyoLXZ5Me6lKW2scp`, regular_web)
2. Anna's Dog Grooming (Talk) (`8HJo6iiPtRXKyGpEs78ofbiy7JMLX7zo`, regular_web)
3. Anna's Dog Grooming Workshop (`6X8PoA0KJsiSvnCkJaqXYIaMIn4bMr9X`, regular_web)
4. Anna's Dog Grooming Workshop (QA) (`cIhLQtjG3GLoX6aWXYRPbnh9PREaj2LM`, regular_web)
5. AWS Service Heroes (`erBT1IQWb2EHBcMio4dQjlcIZqUUQX3E`, regular_web)
6. CIBA Email (`jVRd6ug7aTOLci7vJqOMuyWoRrislFbH`, regular_web)
7. Cursor (`tpc_nQe9aq6rfSmtgptVz23jSn`, third-party dynamic client)
8. Cursor M2M (`nrzyIwMZuDsY8aDXaNaMwaZxOM3FerWg`, non_interactive)
9. Expo Pipeline Lab (`mw7slVl0xn16xgjCLPEN9D3eYk9FqVA5`, native)
10. Google Token Vault Sample (`ETi58HPOAyyZJoxy9qZi5mCbuzyV80qQ`, regular_web)
11. INK TAG (`VH21UTMFKKpgBvFPou0FhMuzlaxb4mrx`, regular_web)
12. INK TAG E2E Tester (`iRmtXSBkUjIVOAdPf2ZJstmk90vP4Sx3`, non_interactive)
13. Marvel Insurance (Hero Shield) (`WLsDOoKSMswgm21ZvD6t68CGJSa2ivUi`, regular_web)
14. MCP Inspector (`tpc_oTdTrcbSVEZvaQeRdHCW2F`, third-party dynamic client)
15. MCP Inspector (`tpc_8QTkyuk73c3xdckmpNmkYM`, third-party dynamic client)
16. MCP Inspector (`tpc_t7JVtpRinE6ecxQkg8wocN`, third-party dynamic client)
17. MCP Inspector (`tpc_86ioziVKUBudTjGvGQbzUi`, third-party dynamic client)
18. MCP Inspector (`tpc_nSsoPrEwXRpMqMJSh3Z1pS`, third-party dynamic client)
19. MCP Inspector (`tpc_eqtGwk4kQAKybqjUvci7Fm`, third-party dynamic client)
20. MCP Inspector (`tpc_s8UqFwdzcnx4Hq1iwBSUPz`, third-party dynamic client)
21. MCP Inspector (`tpc_uQkyUDgxQ5o6BB7cDTFLt2`, third-party dynamic client)
22. MCP Inspector (`tpc_btvgHL81qfV1M6jr9BTYAP`, third-party dynamic client)
23. MCP Inspector (`tpc_g18wxfHEF3N9bdujYnQzYE`, third-party dynamic client)
24. MCP Inspector (`tpc_iVUT6vV8mbcFQgD22bX8Vw`, third-party dynamic client)
25. MCP Inspector (`tpc_qC12fCBMhXAYK6bvbHXtS3`, third-party dynamic client)
26. Otter Ops (API Gateway example) (`YhEnll2qraWFVymr0KaMmk6AFd54ueQX`, regular_web)
27. Otter Train (`CBR8NFocoUkfCCtEPVC9oEciT4s8Ez7E`, regular_web)
28. Party Animals (`gf8SIgu9anvpFFC9bQ3bRWYse5G4TJ3g`, regular_web)
29. Party Animals Preview (QA) (`o8VQtnxit7B5G9qgGZZ7N6O38RQ8W8w6`, regular_web)
30. Phaser Colyseus Tag (`oGqXJ1wuK8dWqH67rhCPMWfPaafJKDvW`, spa)
31. Phaser Tag Booth (ATO) (`WgR4kN6dBohfBSrbeSQ9Ky0X3QrIRXnt`, spa)
32. Sunday Box (`5przLKTXq7I1h8Q4qEd0SetsoNg4PTlp`, regular_web)
33. Tag MCP Scope Probe (`sY7KOcN3WrLtJiBkTfbWE4dIvaC7vPVQ`, non_interactive)
34. Trip Planner (`pyEedqR1cy5UbFE9zdGwh2LLGkC7vA9G`, regular_web)
35. type-splash (`FwDvKiPsib9NjuNj4aLH75SNWO8xLnho`, spa)
36. Volleyball Clips (`LPwDJQtFVDShE8tXdsySh5EfaU9IvT2r`, regular_web)

## 2. Universal Login Branding, Custom Text, and Themes

- **Custom Text (`Pages > Edit text and translations`)**: Reset `login-id` and `login-password` (`en`) via **Reset All to Default**. Verified via Auth0 Management API that `login`, `login-id`, and `login-password` now return `{}`.
- **Branding Theme (`Branding > Update branding theme`)**: Verified at Auth0 defaults (`#635DFF` primary, `#F4F4F6` page background, Auth0 default badge logo/favicon, `branding/themes/default` returns `404 theme_not_found`, Save/Discard disabled).
- **Universal Login Experience**: `new` (identifier-first enabled). No custom page template (no custom domain configured).

## 3. Leftover Tenant Resources (Not Deleted — For Super Otter Decision)

### Custom APIs (11 custom + 2 system)
- `type-splash` (`https://type-splash.vercel.app/api`)
- `Expo Pipeline Lab API` (`https://expo-pipeline-lab.api`)
- `Phaser Colyseus Tag API` (`https://tag.phaser.game`)
- `Focus MCP Server` (`https://focus-mcp-auth0.vercel.app/mcp`)
- `Phaser Tag MCP` (`https://phaser-colyseus-tag-stage.vercel.app/mcp`)
- `Anna's Dog Grooming Talk MCP` (`https://anna-grooming-talk.vercel.app/mcp`)
- `INK TAG API` (`https://inktag.api`)
- `Otters API (API Gateway example)` (`https://otters.api`)
- `Anna's Dog Grooming MCP (Workshop)` (`http://localhost:3000/mcp`)
- `Anna's Dog Grooming MCP (Workshop, Vercel)` (`https://anna-dog-grooming-workshop.vercel.app/mcp`)
- `Arcade Scores API` (`https://arcade-scores-api`)
- *(System)* `Auth0 Management API`, `Auth0 My Account API`

### Connections (9)
- `Username-Password-Authentication` (`auth0`)
- `volleyball-clips-users` (`auth0`)
- `email` (`email`)
- `github` (`github`)
- `google-oauth2` (`google-oauth2`)
- `google-token-vault` (`google-oauth2`)
- `anna-workshop-qa-google` (`google-oauth2`)
- `ciba-calendar-qa` (`google-oauth2`)
- `trip-planner-google-calendar` (`google-oauth2`)

### Roles (3)
- `all-access` (`rol_VfJk8yz41v5LdLjE`) — Agentic Arcade all-access
- `arcade-admin` (`rol_kf1mSwZCUfP0IjYs`) — Agentic Arcade arcade-admin
- `MCP Tool User` (`rol_2wLNxn0lsd0GSFO2`) — Can call the whoami MCP tool

### Other Tenant Resources
- **Actions**: 0
- **Users**: 27
- **Client Grants remaining**: 6 (1 for `Devin CLI` -> Management API; 5 `any-client` / MCP server grants for the MCP APIs above)
- **Organizations**: 0
- **Forms**: 0
- **Flows**: 0
- **Log Streams**: 0
- **Custom Domains**: 0
- **Email Provider**: Not configured

## 4. Affected Vercel Projects (Team `focus-otters-projects`, 96 Audited — 0 Env Vars Modified)

15 Vercel projects lose Auth0 client credentials from the deleted apps (1 additional project, `focus-mcp-auth0`, references `demo-showcase.us.auth0.com` + API audience only, with no deleted client ID):

| Vercel Project | Deleted Auth0 App(s) Referenced | Notes |
| --- | --- | --- |
| `agentic-arcade` | Agentic Arcade (`LpPjMD40saWkWkAmyoLXZ5Me6lKW2scp`) | Also references `https://arcade-scores-api` |
| `anna-dog-grooming-workshop` | Anna's Dog Grooming Workshop (`6X8PoA0KJsiSvnCkJaqXYIaMIn4bMr9X`), QA (`cIhLQtjG3GLoX6aWXYRPbnh9PREaj2LM`) | Both prod and QA client IDs deleted |
| `anna-grooming-talk` | Anna's Dog Grooming (Talk) (`8HJo6iiPtRXKyGpEs78ofbiy7JMLX7zo`) | Also references `https://anna-grooming-talk.vercel.app/mcp` |
| `auth0-api-gateway-otters` | Otter Ops (API Gateway example) (`YhEnll2qraWFVymr0KaMmk6AFd54ueQX`) | Also references `https://otters.api` |
| `aws-service-heroes` | AWS Service Heroes (`erBT1IQWb2EHBcMio4dQjlcIZqUUQX3E`) | |
| `cascadia-talk-demo` | Trip Planner (`pyEedqR1cy5UbFE9zdGwh2LLGkC7vA9G`) | |
| `ciba-email` | CIBA Email (`jVRd6ug7aTOLci7vJqOMuyWoRrislFbH`) | |
| `ink-tag` | INK TAG (`VH21UTMFKKpgBvFPou0FhMuzlaxb4mrx`) | Also references `https://inktag.api` |
| `otter-train` | Otter Train (`CBR8NFocoUkfCCtEPVC9oEciT4s8Ez7E`) | |
| `party-animals-hack-night` | Party Animals Preview (QA) (`o8VQtnxit7B5G9qgGZZ7N6O38RQ8W8w6`) | Preview env only; prod uses `focusotter-demos.us.auth0.com` |
| `phaser-colyseus-tag` | Phaser Colyseus Tag (`oGqXJ1wuK8dWqH67rhCPMWfPaafJKDvW`) | Also references `https://tag.phaser.game` |
| `phaser-colyseus-tag-booth` | Phaser Tag Booth (ATO) (`WgR4kN6dBohfBSrbeSQ9Ky0X3QrIRXnt`) | Also references `https://tag.phaser.game` |
| `phaser-colyseus-tag-stage` | Phaser Tag Booth (ATO) (`WgR4kN6dBohfBSrbeSQ9Ky0X3QrIRXnt`) | Also references `https://tag.phaser.game` |
| `sunday-box` | Sunday Box (`5przLKTXq7I1h8Q4qEd0SetsoNg4PTlp`) | |
| `type-splash` | type-splash (`FwDvKiPsib9NjuNj4aLH75SNWO8xLnho`) | Also references `https://type-splash.vercel.app/api` |
| `focus-mcp-auth0` *(audience only)* | *(none — uses `demo-showcase.us.auth0.com` + `https://focus-mcp-auth0.vercel.app/mcp`)* | Unaffected by app deletions; depends on leftover MCP API |

## 5. Friction Log Notes (Auth0 Dashboard UI)
- Deleting 36 apps in the Auth0 Dashboard has no bulk-delete option; each requires scrolling to Danger Zone, clicking Delete, and typing the exact app name into a confirmation modal.
- In `Pages > Edit text and translations`, clicking **Reset All to Default** opens a confirmation dialog whose cancel button renders the raw untranslated i18n key `custom-textsetAllCustomTextsToDefault.noLabel`.
- Dynamic Client Registration left 13 third-party apps (`12x MCP Inspector`, `1x Cursor`) cluttering the Applications list, each requiring the same manual delete confirmation flow.

## 6. Attached Screenshots (2880x1800, No Secrets)
1. `01-applications-before.png` — Applications list before reset (38 user apps)
2. `02-branding-universal-login-before.png` — Branding visual editor before reset
3. `03-pages-before.png` — Customization > Pages hub
4. `04-app-danger-zone.png` — Application Settings > Danger Zone
5. `05-app-delete-modal.png` — Application Delete confirmation dialog
6. `06-applications-after.png` — Applications list after reset (only `Demo Showcase` and `Devin CLI` remain)
7. `07-custom-text-login-id-before.png` — `login-id` custom text override before reset
8. `08-custom-text-reset-after.png` — Custom text after **Reset All to Default** (with confirmation toast)
9. `09-branding-defaults-after.png` — Branding visual editor verified at Auth0 defaults
