# Setup

## Dependencies

```sh
npm install tailwindcss @tailwindcss/vite clsx tailwind-merge class-variance-authority \
  lucide-react motion @radix-ui/react-slot @radix-ui/react-tabs \
  @radix-ui/react-dialog @radix-ui/react-switch @radix-ui/react-select
```

Optional: `@radix-ui/react-dropdown-menu`, `@radix-ui/react-tooltip`,
`@radix-ui/react-popover` if the UI needs them.

## Vite

Merge into `vite.config.ts`:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Do not add a `tailwind.config.js` or PostCSS config — Tailwind v4 is configured
in CSS via `@theme inline`.

## Files

Copy templates keeping the same relative layout:

```text
src/styles.css                    ← templates/styles.css
src/lib/utils.ts                  ← templates/lib/utils.ts
src/components/ui/*.tsx           ← templates/components/ui/
```

Entry point imports `./styles.css` once. Components import `cn` from
`../../lib/utils`.

## Dark mode

The theme is attribute-driven, not `prefers-color-scheme`:

```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
```

Theme state and persistence pattern:

```tsx
const [theme, setTheme] = useState(localStorage.getItem('app_theme') || 'light');

useEffect(() => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('app_theme', theme);
}, [theme]);
```

Set `color-scheme` per theme (already in `styles.css`) so native controls match.
To avoid a flash on load, set `data-theme` from an inline script in `index.html`
before the app mounts.

## Using the components

Import directly:

```tsx
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
```

All components accept `className` and are merged with `cn()`, so local overrides
are expected. Keep the variant API stable across the app.

## Icons

Use `lucide-react` exclusively:

```tsx
import { Search, Send, Loader2 } from 'lucide-react';

<Search className="size-3.5 text-muted-foreground" />
<Loader2 className="size-4 animate-spin" />
```

- Default size `size-4`; inline/meta `size-3.5` or `size-3`.
- Icon-only buttons: `variant="ghost"` or `"outline"` with `size="icon-sm"`.
- Never color an icon except `text-muted-foreground`, `text-foreground`, or
  `text-background` on inverted surfaces.
