# Preview: profile site redesign

Drafts kept for reference. Nothing in this folder is imported by the site. Comparison pages are deleted once their decision ships; the decisions are recorded in `/DESIGN.md`.

## Current files

| File | What it is |
|---|---|
| `palette.html` | **Chosen** palette: Ice and citrus, 60-30-10. Pesisir kept as a draft alternative |
| `content-en.md`, `content-id.md` | Full copy per section, English (default) and Indonesian |
| `screenshots/` | SIGAP live demo captures for the Work section (to be tidied later) |

The design direction itself lives in `/DESIGN.md` at the repo root.

## Decisions so far

| Topic | Decision |
|---|---|
| Purpose | Personal profile (CV-like, full record). Job-targeted resume is separate, later |
| Language | English default at `/`, Indonesian at `/?lang=id`, choice remembered in the browser. No auto-detect |
| Labels | No "junior" or "senior". Two tracks: web development and security |
| Structure | Hero, About, Story, Work, Skills, Credentials, Contact |
| Hero and Story | Kept from the "timeline story" layout, wording included |
| SIGAP screenshot | In Work, not in the timeline. Kept as captured (banner and data date come from the live demo itself); retake if the team updates the demo |
| UI style | Aurora gradient, static, own palette, hero and contact band only |
| Palette | Ice and citrus, 60-30-10. Pesisir is a draft alternative |
| Font | Archivo (wide cut for headings, normal for text) |
| Capstone roles | Project Manager and DevOps Engineer (whole program); Security Engineer (SIGAP, 1 Jul to 31 Dec 2026) |
| Repos | AWG is not a project: not in Work, only named in the capstone timeline entry; Lobby Dashboard shown without link; berdampak-utama excluded; private repos (VirageAwie, QueueNova, Family Tracker) shown without link |
| Work | Three tiers: featured SIGAP; selected VirageAwie and RaftCraft; Lobby and QueueNova as expandable rows; all projects on `/projects/` |
| Section edges | Rounded corners on dark sections, no gradient fades |
| Header | Hides on scroll down, soft shadow once scrolled |

## Later (not blocking)

- Movie Catalogs period; VirageAwie, QueueNova and Family Tracker details (what you built)
