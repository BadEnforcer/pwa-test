This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Dual-domain PWA test (consumer + admin)

This repo is set up to behave like **two separate installable PWAs** from **one Next.js project**:

- `xyz.com` → consumer app (routes at `/`)
- `admin.xyz.com` → admin app (requests are rewritten to `/admin/*`)

Each origin serves its own `manifest.webmanifest` and `sw.js` (host-aware), so browsers will install them as **two separate apps**.

### Vercel setup

1. Deploy this repo as a single Vercel project.
2. In Vercel → Project → Settings → Domains:
   - Add `xyz.com`
   - Add `admin.xyz.com`
3. Ensure your DNS points both to Vercel (exact records depend on your registrar):
   - `xyz.com` (apex) → Vercel recommended records
   - `admin` subdomain → CNAME to Vercel

### Verify it works (Chrome)

1. Visit consumer: `https://xyz.com`
2. Open DevTools → Application:
   - **Manifest**: should show name “Consumer App”
   - **Service Workers**: should show a registered worker at `/sw.js`
3. Install the app (browser install prompt or “Install” in the address bar)
4. Visit admin: `https://admin.xyz.com`
   - Page should render from `/admin` route tree (via middleware rewrite)
   - Manifest should show name “Admin App”
5. Install again. You should now have **two separate installs** (one per origin).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
