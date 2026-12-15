# Design language

## Palette

The palette is the Tailwind neutral scale only. Tokens come from
`templates/styles.css`; every component consumes them through Tailwind classes
(`bg-background`, `text-muted-foreground`, `border-border`, ...).

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | `#fafafa` | `#0a0a0a` | app canvas |
| `--foreground` | `#0a0a0a` | `#fafafa` | text, primary fills, active accent |
| `--card` | `#ffffff` | `#101010` | surfaces |
| `--muted` / `--accent` | `#f5f5f5` | `#1a1a1a` | hover, inset panels |
| `--muted-foreground` | `#737373` | `#a3a3a3` | secondary text |
| `--border` / `--input` | `#e5e5e5` | `#262626` | 1px separators, control borders |
| `--ring` | `#a3a3a3` | `#525252` | focus-visible ring |

Rules:
- Never use blue/green/red/amber. Destructive actions are outlined and invert to
  `bg-foreground text-background` on hover.
- Status is conveyed with fill + label, not hue:
  - primary/solid badge → black fill, white text (important: replied, active)
  - outline badge → border + foreground text (needs attention, secondary)
  - muted badge → gray fill, muted text (neutral, excluded)
- Success/error toasts use a neutral card with a lucide check/alert icon, never a
  colored background.

## Typography

- Font: Geist → Inter → system sans. Mono only for email bodies/code.
- Base size 14px, line-height 1.5.
- Scale: `text-2xl` page title, `text-lg` sheet/auth title, `text-sm`/`text-[13px]`
  body, `text-xs`/`text-[11.5px]` metadata, `text-[10px]` uppercase eyebrow.
- Headings use `font-semibold tracking-tight`. Labels `text-[12.5px] font-medium`.
- Truncate aggressively in rows (`truncate`, `min-w-0`) instead of wrapping.

## Layout

- App shell: fixed `h-screen` flex, 248px sidebar (`border-r`), 56px topbar
  (`border-b`), scroll container `flex-1 overflow-y-auto` with a centered
  `max-w-[1180px]` content column and `px-4 sm:px-8 py-6 sm:py-8`.
- Page header: eyebrow, title, description, right-aligned action; stacks on mobile.
- Spacing rhythm: 3/4/5/6 for gaps and padding; avoid large empty areas.
- Use `grid grid-cols-1 gap-*` explicitly. Rows/cards inside grids need `min-w-0`
  so long text or selects cannot push the layout wider than the viewport.
- Lists: single `Card overflow-hidden` with rows separated by `border-b` and
  `last:border-b-0`; row hover `hover:bg-accent/50`.
- Cards: `rounded-xl border border-border bg-card`; header/body `p-5`.
- Empty states: dashed border, centered icon tile, short title, one sentence,
  optional primary action.
- Settings/detail pages: two-column `lg:grid-cols-2` card grid.

## Controls

- Buttons (`templates/components/ui/button.tsx`):
  - default: black fill, white text, `shadow-[0_1px_2px_rgba(0,0,0,.12)]`
  - outline: card background, 1px border, hover `bg-accent`
  - ghost: muted text, hover `bg-accent text-foreground`
  - destructive: transparent with foreground border, inverts on hover
  - sizes: `xs h-7`, `sm h-8`, default `h-9`, `lg h-10`, `icon size-9`,
    `icon-sm size-8`, `icon-xs size-7`
  - all have `active:scale-[0.985]`, 150ms transition, focus ring.
- Inputs/textarea/select: `h-9`, `rounded-md`, 1px border, card background,
  focus `border-foreground/40` + `ring-2 ring-ring/30`.
- Switch: 38×22 track, 18px thumb, checked `bg-primary`, unchecked `bg-input`.
- Tabs: `bg-muted` pill container; active trigger `bg-card shadow-sm`.
- Badges: `rounded-full px-2 py-0.5 text-[11px] font-medium`.
- Sheets (drawers): fixed panel `sm:max-w-[720px]`, `border-l`, overlay
  `bg-black/40`, animate with the sheet keyframes in styles.css.
- Tooltips/metadata: text-only, no chrome.

## States and motion

- Loading: skeletons with shimmer (never a centered spinner for page loads);
  inline operations use `Loader2 animate-spin` + verb.
- Hover: color/background shifts only; no lift or glow.
- Active nav: `layoutId` motion pill behind the item.
- Transitions: page fade-up 200ms; rows stagger 12ms capped at 150ms;
  collapsibles 200ms height/opacity; drawer 340ms cubic-bezier(0.32,0.72,0,1);
  toast 180ms slide/scale.
- Long-running actions: disable all related controls, show indeterminate
  progress bar at top of the card (`progress-bar` class), spinner in the button.

## Anti-patterns

- No gradients, glass blur, neon, colored status dots, or emoji as UI icons.
- No `justify-between` action rows that can fling a primary button to the far
  right on wide screens; prefer a full-width action row under content.
- No fixed-width columns without mobile fallbacks; no horizontal scroll.
- No raw hex values in components — use theme tokens.
- No accent color for focus; use `ring-ring`.
