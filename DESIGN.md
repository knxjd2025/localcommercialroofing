# DESIGN.md: localcommercialroofing.org

Design process per the frontend-design skill: brainstorm a token system, self-critique against the brief, revise, then build. This document is the record.

## Subject, audience, job

Subject: commercial roofing systems, costs, and lifecycle decisions.
Audience: facility managers, property managers, building owners. People who read submittals, sign six-figure POs, and get burned by contractor brochures.
The page's single job: be the technical reference a facility manager bookmarks and trusts in 5 seconds.

Aesthetic direction (from the brief, followed exactly): engineering spec sheet / technical submittal. NOT a contractor brochure. Light ground, cool and technical, data tables as first-class design elements.

## Brainstorm

### Palette (named tokens)

| Token | Hex | Role |
|---|---|---|
| membrane | #F6F8F8 | Page ground. TPO white, slightly cool, never cream. |
| panel | #FFFFFF | Card and table surfaces. |
| graphite | #1F272B | Ink. Headlines, body. |
| graphite-soft | #54646C | Secondary text, captions. |
| seam | #DEE5E7 | Hairlines, table rules. |
| seam-strong | #B9C6CA | Emphasized rules, input borders. |
| spec | #0B5A63 | Primary. Deep spec-book teal: links, buttons, active states. |
| spec-deep | #073E45 | Hover state of spec. |
| spec-wash | #E5F0F1 | Tinted panels behind spec elements. |
| polyiso | #C08312 | The one warm accent. Polyiso-foam amber for data callouts, highlighted figures, insulation in diagrams. Restrained: numbers and marks only, never large surfaces. |
| polyiso-wash | #F8F1DF | Wash behind flagged data callouts. |
| intact | #2F6B4F | Success state only (form submitted). |

Explicitly avoided per brief: warm cream + terracotta, near-black + acid green, newspaper broadsheet hairline look. The ground is cool white-grey, the rules are structural (they mark table anatomy and drawing frames), not decorative broadsheet hairlines.

### Type

| Role | Face | Why |
|---|---|---|
| Display | Barlow Semi Condensed (600/700) | DIN-flavored grotesque. Reads like highway signage and equipment labels, the visual dialect of engineering documents. Not Archivo (Manual owns it), not Space Grotesk. |
| Body | Public Sans (400/600/700) | The US government design-system face. Plain, highly readable, zero salesmanship. Exactly the register a facility manager trusts. |
| Data / mono | Spline Sans Mono (400/600) | All dimensions, cost figures, sheet codes, table headers, eyebrow labels. Distinct from the Manual's Plex Mono. |

Type is the personality carrier: condensed display headlines set tight, mono spec-labels in tracked uppercase, body kept plain. No serif anywhere: submittals do not use one.

### Layout concept

Every page is a sheet from a technical submittal package:

```
+------------------------------------------------------+
| LOGO   Systems  Tools  Guides  Blog  [Request btn]   |
+------------------------------------------------------+
| SPEC-LABEL EYEBROW                                    |
| Condensed display H1              +----------------+ |
| Plain dek in Public Sans          |  CROSS-SECTION | |
| [primary]  [secondary]            |  detail frame  | |
|                                   |  w/ title block| |
+------------------------------------------------------+
| DRAWING INDEX (systems table: sheet, system, life,   |
| installed cost, link) : the spec-book move           |
+------------------------------------------------------+
```

Data tables get full anatomy: mono uppercase column heads, strong top rule, hairline row rules, right-aligned numeric columns in mono.

### Signature element

The labeled SVG roof-system cross-section, rendered as a detail drawing:

- A bordered detail frame with corner ticks and a title block strip along the bottom (sheet code like LCO-TPO-01, SCALE: NTS, system name), exactly like a submittal detail sheet.
- The layer stack drawn with role-true treatments: solid membrane, dotted cover board, diagonally hatched polyiso (in polyiso amber, the accent used where it is literally true), dashed vapor retarder, fluted steel deck.
- Numbered leader lines out of each layer, keyed to an adjacent Layer Schedule HTML table (number, layer, spec, nominal thickness). The schedule table doubles as a quotable atom on every system page.

Echo motif: a 4-line stacked-layer divider (membrane / cover board / insulation / deck weights) used as a section divider, subtle, 1 to 3px rules.

## Self-critique pass (what changed and why)

1. First palette draft had teal + amber + green + a steel blue. Too many voices for a spec sheet. Cut to spec teal (interaction) + polyiso amber (data only) + intact green confined to form success.
2. First hero idea was a big cost number with a small label and supporting stats. That is the template answer the skill warns about. Replaced with the thing no competitor opens with: the labeled TPO cross-section as the hero graphic, plus a drawing-index table of all seven systems. The hero IS the reference material.
3. Numbered markers: justified here and only here. The layer numbers in the cross-section encode a real physical stack order (weathering surface down to structure). No decorative 01/02/03 section numbering anywhere else.
4. Title block risk check: sheet codes and SCALE: NTS could read as cosplay if overdone. Kept to the drawing frames only (where the vernacular is literally accurate), never on prose pages.
5. First draft used full text labels inside the SVG. At 360px wide they become unreadable. Revised to numbers-in-circles inside the drawing plus an always-adjacent HTML schedule table: better on mobile, better for AI quoting, more submittal-true.
6. Register check on copy: cut every marketing adjective. Buttons say what happens ("Browse systems", "Request an assessment"). The trust strip states facts (no display ads, ranges dated, owner disclosed), not values.

## Post-build visual pass (screenshots, dev server)

- Title block center cell overflowed into the SCALE cell on long assembly names: truncated to
  44 chars.
- Number circles collided on thin adjacent layers (membrane over cover board): added a
  min-gap label distribution pass; leader lines now run slightly diagonal from true layer
  midpoints to spaced labels, which is also how real submittal details annotate thin layers.
- Everything else held up: drawing index table, polyiso underline on result figures, teal
  segmented controls, footer layer-divider.

## Build notes

- Motion: one orchestrated moment only, the cross-section layers fade-build on load (CSS, respects prefers-reduced-motion). Nothing else animates except hovers.
- Quality floor: skip link, visible focus (2px spec outline), semantic tables with caption/scope, responsive to 360px, reduced motion respected.
- Tables never overflow the page: wide tables scroll inside their own container.
