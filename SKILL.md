---
name: Monochrome Vercel UI
description: Build or restyle web app interfaces in a strictly monochromatic, Vercel-style design system with shadcn-style components, Tailwind v4, lucide icons, and smooth Motion animations. Use for requests like "make it monochrome", "black and white UI", "Vercel-like dashboard", "shadcn look", "add smooth animations", glass-free minimal SaaS UI, or designing admin panels, tables, lists, drawers, and settings pages in this style.
---

# Monochrome Vercel UI

A reusable React + Tailwind v4 design system: pure grayscale, 1px neutral borders,
small radii, restrained shadows, lucide icons, shadcn-style local components, and
Motion-driven micro-animations. No accent colors, gradients, or glassmorphism.

## Workflow

1. Read `references/design-language.md` and follow its rules exactly.
2. Install dependencies (see `references/setup.md`).
3. Copy templates you need into the project, preserving relative paths:
   - `templates/styles.css` → `src/styles.css`
   - `templates/lib/utils.ts` → `src/lib/utils.ts`
   - `templates/components/ui/*` → `src/components/ui/*`
   - `templates/vite.config.ts` → `vite.config.ts` (merge with the existing config)
   - `templates/app-shell-example.tsx` → reference only, adapt into the app
4. Keep the CSS variable contract (`--background`, `--foreground`, ...). Never
   introduce colored values; express state with weight, borders, fill, and opacity.
5. Use Motion for entrances/exits and CSS keyframes for loops (skeletons, progress,
   drawers). See `references/animations.md`.
6. Verify: `tsc --noEmit` / build, plus a visual check at 1440, 768, and 390 px.
   Confirm `document.documentElement.scrollWidth === innerWidth` (no horizontal
   overflow) and check both themes (`data-theme="dark"`).

## Non-negotiable rules

- Grayscale only. The single "accent" is `--foreground` (black in light mode,
  near-white in dark mode). Selection, focus rings, and active states are gray.
- Prefer borders over shadows. Shadows are tiny (`shadow-sm`, `0 1px 2px rgba(0,0,0,.08)`).
- Radii: controls `rounded-md`, cards `rounded-xl`, pills `rounded-full`.
- Typography: sans stack (Geist/Inter/system). Headings `tracking-tight`,
  `text-2xl font-semibold`; body `text-sm` / `text-[13px]`; meta `text-xs` and
  `text-muted-foreground`. Eyebrows: `text-[10px] font-semibold uppercase tracking-[0.14em]`.
- Icons: `lucide-react`, `className="size-4"` (or `size-3.5` inline), stroke
  default, `text-muted-foreground` unless active/inverted. Icon buttons are
  `size-8`/`size-9` with `variant="ghost"`.
- Motion durations: 150–350 ms, ease `[0.32, 0.72, 0, 1]` for movement,
  `ease-out` for fades. Respect reduced motion when adding long animations.
- Animated loading states must disable their triggering controls and swap the
  icon for a spinner + verb ("Sending…"), not just spin silently.

## Templates

| File | Purpose |
| --- | --- |
| `templates/styles.css` | Tailwind v4 import, theme tokens, dark variant, keyframes, skeletons, sheet animations |
| `templates/vite.config.ts` | React + `@tailwindcss/vite` setup |
| `templates/lib/utils.ts` | `cn()` helper |
| `templates/components/ui/` | Button, Card, Input, Textarea, Label, Badge, Tabs, Switch, Select, Sheet, Skeleton, Separator |
| `templates/app-shell-example.tsx` | Sidebar + topbar + page transitions + toasts + nav active pill |

## References

- `references/design-language.md` — tokens, layout, components, states, anti-patterns.
- `references/setup.md` — dependencies, wiring, theme toggle, dark-mode variant.
- `references/animations.md` — Motion recipes, CSS keyframes, drawer/list/skeleton patterns.
