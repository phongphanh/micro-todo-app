# Todo Manager

React, TypeScript, TanStack Router, Tailwind CSS, and shadcn/ui.

## Development

```bash
pnpm install
pnpm dev
```

## Cloudflare Pages Deployment

This project is configured for Cloudflare Pages static hosting, not Cloudflare Workers.

Cloudflare Pages settings:

- Build command: `pnpm build`
- Build output directory: `dist`
- Framework preset: Vite

The repository includes:

- `wrangler.toml` with `pages_build_output_dir = "./dist"`
- `public/_redirects` with an SPA fallback for TanStack Router routes
- `deploy:pages` script for direct Wrangler Pages deploys

Deploy from the CLI:

```bash
pnpm deploy:pages
```

Preview the Pages build locally:

```bash
pnpm preview:pages
```

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```
