# DESIGN.md Format Specification

Google Labs `DESIGN.md` standard (<https://github.com/google-labs-code/design.md>): YAML frontmatter (**normative tokens**) + Markdown body (**rationale** in canonical `##` order).

## Token schema

```yaml
---
version: alpha                # optional
name: <string>                # required
description: <string>         # optional
colors: { <name>: "#1A1C1E" } # any CSS color; hex #RRGGBB recommended
typography:
  <name>:
    fontFamily: Public Sans   # required
    fontSize: 1rem            # required (Dimension)
    fontWeight: 700           # optional
    lineHeight: 1.5           # optional (unitless multiplier recommended)
    letterSpacing: -0.02em    # optional
rounded: { sm: 4px, md: 8px }
spacing: { sm: 8px, md: 16px }
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 12px 24px
  button-primary-hover:       # variants are separate entries
    backgroundColor: "{colors.tertiary-container}"
---
```

- **Types:** Color (hex/rgb/hsl/oklch/color-mix), Dimension (`px`/`em`/`rem`), Token Reference (`{path.to.token}` — primitives generally; composites allowed in `components`), Typography object.
- **Valid component props:** `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`.
- **Unknown content:** preserve unknown headings/props and valid CSS colors; error on unresolvable `{path.to.token}` references.

## Canonical prose section order

Present `##` sections must follow this order (any may be omitted):
1. `Overview` (alias: `Brand & Style`) · 2. `Colors` (define `primary` min) · 3. `Typography` · 4. `Layout` (`Layout & Spacing`) · 5. `Elevation & Depth` (`Elevation`) · 6. `Shapes` · 7. `Components` · 8. `Do's and Don'ts`.

## Tooling & mapping

- **Lint / diff:** `npx @google/design.md lint DESIGN.md` and `npx @google/design.md diff DESIGN.md DESIGN-v2.md` — run **only** when already available or package resolution is authorized (never install to continue; else check YAML/refs/section order/contrast manually and mark automated lint `UNVERIFIED`).
- **CSS / Tailwind mapping:** emit `:root { --color-primary: ...; --radius-sm: ...; --spacing-sm: ... }` or Tailwind `theme.extend` entries. Components must reference tokens/CSS variables exclusively—zero hardcoded colors or magic px values.
