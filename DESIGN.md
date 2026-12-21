# DESIGN.md

Design direction for spectraval.github.io. Approved by the owner on 21 Dec 2026. Page text lives in `src/content/`; early copy drafts are in `src/preview/` (`content-en.md`, `content-id.md`).

Design read: a personal profile with a landing-page feel, for recruiters and tech leads in web development and security. Confident and readable, not rigid.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## Palette: Ice and citrus (60-30-10)

| Role | Share | Token | Hex | Used for |
|---|---|---|---|---|
| Main | 60% | `--color-main` | `#F3F7F8` | Page background: hero base, About, Work, Skills, Credentials |
| Second | 30% | `--color-second` | `#142430` | Dark blocks (Story, Contact), all headings and body text, borders |
| Loud | 10% | `--color-loud` | `#F2D530` | Primary button fill, major timeline dots, link underlines, status label |
| Muted on main | | `--color-muted` | `#3E5566` | Secondary text and section labels on light backgrounds |
| Muted on dark | | `--color-muted-dark` | `#B9C8D2` | Secondary text and timeline rail on dark blocks |

Aurora tints (hero): `#CFE6F2` (ice), `#D9EEE4` (mint ice), `#F6E98A` (citrus glow).
Aurora tints (contact band, dark): `#28506A`, `#1F3A4D` over `#142430`.

### Contrast (checked with the antislop contrast script)

| Pair | Ratio |
|---|---|
| Second on main | 14.70:1 |
| Main on second | 14.70:1 |
| Loud on second | 10.82:1 |
| Second on loud | 10.82:1 |
| Muted on main | 7.22:1 |
| Muted-dark on second | 9.25:1 |
| Text on lightest/darkest aurora stop | 12.16:1 minimum (light), 7.96:1 minimum (dark) |
| **Loud vs main (non-text)** | **1.36:1: fails 3:1** |

Rule from the last row: **on light backgrounds, loud is only a fill inside a dark border, never text, never a borderless shape.** On dark blocks loud may be used as text, dots or lines.

## Aurora gradient

- Static. No animation of any kind.
- Only in two places: the hero background and the contact band.
- Built from layered radial gradients over the base color, using the tints above only. No blue-to-purple, no orbs elsewhere.
- Any new tint must pass 4.5:1 against the text that sits on it, checked at the lightest (or darkest) stop.

## Typography

- **Archivo** (variable, width and weight axes), self-hosted via fontsource. One family for everything.
  - Headings, statement, big email: width 112%, weight 800 to 900, tight letter-spacing (-0.02em).
  - Body and UI: width 100%, weight 400 to 700.
- Why: the wide cut gives the hero its poster voice (from the "field poster" direction the owner liked), the normal cut stays readable for long text.
- No monospace. No all-caps labels. Body line length under 75 characters.
- Scale: statement `clamp(2.1rem, 5vw, 4rem)`; section headings about 1.6 to 2.2rem; body 1rem to 1.125rem; labels 15px bold in muted.

## Layout

- Single page, 7 sections in reading order: Hero, About, Story, Work, Skills, Credentials, Contact.
- Left-aligned content, max width about 1180px, generous section padding.
- Rhythm: light, light, **dark (Story)**, light, light, light, **dark aurora (Contact)**.
- Header: sticky; slides up on scroll down, back on scroll up. Transparent at the very top; once scrolled, light background with a soft shadow (`0 2px 12px` of second at 14%) and no line. This is the only shadow on the site: it marks the one element that floats above the content.
- Section edges: dark blocks have rounded corners, 40px (28px below `sm`), echoing the curved turns of the timeline. Story is rounded on all four corners; Contact only on top, because the dark footer follows it. No gradient fades between light and dark (the middle band turns muddy grey).
- Screen rhythm: the hero (with the header) is exactly one screen on every device. From the `lg` breakpoint up, every other section is at least one screen tall with its content centered; Work is split into two screens (SIGAP; then the selected and more projects). Phones and tablets keep natural section heights. No scroll snapping.
- Work, three tiers: one featured project (SIGAP: screenshot plus text, two columns); selected projects, at most one row of two, each with a short write-up; more projects, two one-line rows that expand in place (native `<details>`), then a "See all projects" link. Which project sits in which tier is set in `workLayout` in `src/content/shared.js`.
- Projects page (`/projects/`): every project as an expandable row, grouped into Capstone, Community service (PKM) and Personal. Same header (links point back to the home sections), footer and language switch as the home page. From `md` up each row is a four-column grid (period, name, summary, toggle) so the columns line up.
- Story, desktop (`lg` and up): serpentine timeline. Rows of four run left to right, turn down at the right end, run right to left, and the last row ends in a dashed tail pointing down. Dates sit in pills on a dashed line; major entries have loud pills and larger headings. Entries are in date order: milestones and personal projects together. Two rows fit one screen; a third row is fine once there is enough content, and then Story may run taller than one screen.
- Story, phones and tablets: vertical timeline with the same entries.

## Components

| Component | Rule |
|---|---|
| Primary button | Loud fill, 2px second border, second text, pill radius, min height 48px |
| Secondary button | Transparent, 2px border, pill radius |
| Button hover | Swap to second fill with main text (on dark: main fill, second text) |
| Links | Text in current color, 3px loud underline, offset 4px |
| Status label (e.g. "Live") | Square, loud fill, 2px second border. Only for a real status |
| Screenshot frame | Square corners, 2px second border, fixed aspect ratio |
| Focus | 3px solid outline in current text color, offset 3px, on every interactive element |

Radius: pill only on buttons (clear tap target); everything else square.

## Motion

Hover and focus state changes only. Respect `prefers-reduced-motion`.

## Draft alternative: Pesisir

Kept for reference, not in use. Main `#EAF4F1`, second `#0E3B39`, loud `#FF8A65` (loud vs main 2.06:1, same border rule applies). Hero tints `#A9DDD6`, `#F6CF7E`, `#F9B9A2`. Preview in `src/preview/palette.html`.
