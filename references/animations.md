# Animations

Two layers:

1. **Motion** (`motion/react`) for enter/exit, layout, stagger, and presence.
2. **CSS keyframes** in `styles.css` for infinite loops (shimmer, progress) and
   Radix `data-state` animations (sheet/overlay) that must run without React.

Shared easing: movement uses `[0.32, 0.72, 0, 1]` (Vercel-style expo-out);
fades use `ease-out`. Keep UI transitions ≤ 350ms.

## Page transition

```tsx
import { AnimatePresence, motion } from 'motion/react';

<AnimatePresence mode="wait">
  <motion.div
    key={page}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -4 }}
    transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
  >
    {content}
  </motion.div>
</AnimatePresence>
```

## Staggered list rows

Cap the delay so long lists don't crawl:

```tsx
<motion.button
  key={item.id}
  initial={{ opacity: 0, y: 4 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.18, delay: Math.min(index * 0.012, 0.15) }}
>
```

## Active nav pill (layout animation)

Render a single `layoutId` pill only in the active item. Scope the id per
sidebar instance if the same nav renders twice (desktop + mobile drawer):

```tsx
{active && (
  <motion.span
    layoutId={`nav-active-${scope}`}
    className="absolute inset-0 rounded-md bg-accent"
    transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
  />
)}
```

## Collapsible / accordion

```tsx
<AnimatePresence initial={false}>
  {open && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
      className="overflow-hidden"
    >
      {body}
    </motion.div>
  )}
</AnimatePresence>
```

## Drawer (Radix Sheet)

Mark the overlay/content and animate based on `data-state`:

```css
.sheet-overlay[data-state='open'] { animation: overlay-in 0.2s ease-out; }
.sheet-overlay[data-state='closed'] { animation: overlay-out 0.16s ease-in forwards; }
.sheet-content[data-state='open'] { animation: sheet-in 0.34s cubic-bezier(0.32, 0.72, 0, 1); }
.sheet-content[data-state='closed'] { animation: sheet-out 0.2s ease-in forwards; }
```

Keyframes live in `templates/styles.css` (`overlay-in/out`, `sheet-in/out`).

## Toast

```tsx
<AnimatePresence>
  {message && (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
      className="fixed bottom-5 right-5 z-[100] ..."
    />
  )}
</AnimatePresence>
```

Auto-dismiss with a 3.5s timer in an effect; clear the timer on unmount.

## Skeleton shimmer

CSS only; a gradient sweep using the `shimmer` keyframe:

```css
.skeleton { position: relative; overflow: hidden; background: var(--muted); }
.skeleton::after {
  content: '';
  position: absolute; inset: 0; transform: translateX(-100%);
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent);
  animation: shimmer 1.6s infinite;
}
[data-theme='dark'] .skeleton::after {
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.06), transparent);
}
```

Use skeleton layouts that mirror the real content (avatar tile, two text lines,
right-side meta), not a generic spinner.

## Long-running action (send/import/save)

```tsx
const [sending, setSending] = useState(false);

<div className="relative ...">
  {sending && (
    <div className="absolute inset-x-0 top-0 h-0.5 overflow-hidden bg-muted">
      <div className="progress-bar h-full w-1/2 bg-foreground" />
    </div>
  )}
  <Button disabled={sending} onClick={send}>
    {sending ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
    {sending ? 'Sending…' : 'Send now'}
  </Button>
</div>
```

Rules: disable the button and related selectors, keep layout stable (spinner
replaces icon, label changes), and show the progress bar only while pending.

## Reduced motion

For non-essential loops or large movement, wrap in a media query:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Keep functional spinners (they indicate progress). Only add this block when the
app has decorative motion that could bother users.

## Performance

- Animate `transform` and `opacity`; avoid animating width/height on large lists.
- Use `layout` sparingly; it measures on every render.
- Don't run both Motion and CSS animation on the same element.
