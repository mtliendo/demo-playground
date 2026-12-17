# DevRel Toolbox: decisions and learnings

The running record of the DevRel Toolbox redesign (December 2026): what was decided, what was tried and rejected, and how to rebuild the hero assets. Read this before changing the home page, the name, or the visual direction.

Product truth (users, purpose, brand rules) lives in [`PRODUCT.md`](../PRODUCT.md). Visual tokens and rules live in [`DESIGN.md`](../DESIGN.md), which is **out of date** for the home page; see "Open items" below.

## Status

- Branch: `devrel-toolbox`. Not merged, not opened as a PR yet.
- Design pass target: 2026-12-11. Launch: **2027-01-15**.
- Done on the branch: the rename, the animated toolbox hero on `/`, and the Playbooks kind with eight playbooks (`content/playbooks/`, conventions in [`PLAYBOOKS.md`](PLAYBOOKS.md)).
- Not built yet: everything under "Planned" below.

## Decisions

| Date | Decision |
|---|---|
| 2026-11-30 | The site is a library of what an Auth0 developer event needs: demos, demo apps, workshops, presentations, agent skills, and event playbooks. Primary users are Auth0 Heroes, solutions engineers and regional teams running an event without DevRel in the room; leadership and partner teams are secondary. |
| 2026-11-30 | **Never use "field" in any name or copy.** At Auth0, "field" means sales. |
| 2026-12-01 | Auth0 purple and orange stay. Everything else (dark background, page structure, Figtree) was open for change. |
| 2026-12-01 | The feeling to aim for: "a pro kit, ready to go": confident, crafted, everything labeled. Pride, not whimsy. Success is both: someone can pick an entry and run it alone, and the site shows leadership what DevRel has built. |
| 2026-12-09 | **Name: DevRel Toolbox** (the site was "Auth0 DevRel Demo Library" / "Auth0 Showcase"; "Event Kit" and "DevRel Kit" were interim names). |
| 2026-12-09 | The home page is **one toolbox, seen once**: its label is the page title, hovering opens the lid, light pours out, and the kit's contents rise. No split hero, no grid of equal cards above the fold. |
| 2026-12-09 | Less purple. The body is a deep plum powder-coat, with Auth0 orange only on hardware (latches, corner caps, handle brackets). |
| 2026-12-10 | **The toolbox must look rendered, not drawn.** It's a generated still animated into a real lid-opening video. Code-drawn versions were rejected (see below). |
| 2026-12-10 | **The lid must actually open.** Hover scrubs the video forward, leaving scrubs it back. A crossfade between a closed and an open picture was rejected because the motion is the point. |
| 2026-12-10 | Next: **four toolboxes on the home page, one per category**, each linking to it: Demos, Workshops, Playbooks, and Speakers & Partners. |
| 2026-12-10 | Next: a separate **"Plan an event in a city"** section. Search a city to get everything for an event there: demos and workshops run there, playbooks, local speakers and panelists, partner companies. |
| 2026-12-10 | **No speaker, panelist, or partner contact details on the public site.** Later, those pages go behind an Auth0 login limited to Okta staff. Until then the site links to the internal source for contacts. |

Earlier decisions from the approved 2026-12-01 proposal, still to build:

- Add **Workshops** as a catalog kind, following the pattern Presentations used in PR #14 (types, content parser, routes, nav, submit card, issue template, `scripts/shoot.mjs`), with one `draft: true` example. Playbooks is done (2026-12-14).
- Add **FGA** and **Agent gateway** topics.
- Demo pages: show screenshots first, and replace the empty 16:9 "video coming soon" box with a one-line note until a walkthrough video exists (0 of 9 demos have one).
- Group the home catalog by kind, so skills don't leave tall empty cards in a mixed grid.
- Remove the card image's scale-on-hover, which DESIGN.md disallows.
- Anna's dog-grooming workshop entries stay demos.

## Coming soon (leave room, don't build)

- Sam Bellen's Agent Gateway demo (due 2026-12-14)
- Michael Liendo's Poppy demo and his post-re:Invent lab workshop
- Daizen Ikehara's FGA demo
- Jessica Quick's event playbooks: the first eight are in `content/playbooks/` as of 2026-12-14; her versions replace or extend them

## Rejected approaches, and why

| Tried | Verdict |
|---|---|
| A CSS 3D toolbox (`transform-style: preserve-3d` faces, clip-path beams) | "Looks like you just painted some rectangles." |
| A Three.js / react-three-fiber toolbox from primitives (rounded boxes, cylinders, flat colors, shader light cones) | "Looks like a child made it... so 1990s video game." Primitives with no textures or wear can't reach product-render quality. |
| Two generated stills (closed, open) crossfaded on hover behind a burst of light | "Why does it fade out and in? That defeats the animation of the open." The two stills also didn't match. |
| `@react-three/postprocessing` bloom | Turned the whole frame black with `three` 0.187. Moot now that Three.js is gone. |

## Earlier video-scrubbed hero prototype (removed)

The earlier video-scrubbed hero prototype (`open.mp4` + `closed.jpg` + its component) was superseded by the roadshow WebP frame-sheet suitcase in `components/roadshow/motion.tsx` and `public/roadshow/`, and its unused files were removed. See [`ROADSHOW.md`](ROADSHOW.md#rebuild-the-suitcase) for how the current hero works and how to rebuild its assets.

## Working on this repo

- pnpm isn't on PATH on the maintainer's machine; run it through corepack: `corepack pnpm dev --port 3100`.
- `next dev` rewrites the block in `AGENTS.md`; see the note inside it.
- Next 16: `next/dynamic` with `ssr: false` only works inside a Client Component.
- Pull requests go to `mtliendo/demo-playground`. Never push to `main` or merge; show the PR text to Chris before creating it.

## Open items

- **DESIGN.md is out of date.** Its motion rules ("nothing over 320 ms", "only animate transform/opacity") and "one accent per view" don't describe the toolbox hero, and its header and demo-page order predate the rename. Rewrite it from the built site, and get Chris's approval first.
- Four category toolboxes: four stills plus four clips (about 360 Weave credits on Fast).
- "Plan an event in a city" section and data model.
- Workshops kind, topics, demo-page and catalog fixes listed above.
- Pull request to `mtliendo/demo-playground`.
