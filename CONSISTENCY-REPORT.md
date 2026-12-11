# Repository Consistency Report

Generated 2026-12-11 after auditing the SEO, URL, HTTPS, asset, and metadata changes.

## Checks that passed

- `npm run build` completes successfully.
- `npm run lint --prefix frontend` completes successfully.
- The canonical site URL is HTTPS and is reused by metadata, sitemap, robots, and structured data.
- Open Graph and Twitter metadata point to `/og-image.png`.
- `frontend/public/og-image.png` exists and is a 1200 x 630 image.
- `/contact` redirects to `/contact-us` and trailing slashes are disabled.
- `src/proxy.ts` upgrades deployed requests that arrive with `x-forwarded-proto: http`.
- `/llms.txt` is implemented as a route and includes the public site sections and contact details.
- Raster assets in `frontend/public` were compressed and remain present at their existing paths.
- External URLs found in application code use HTTPS. SVG namespace declarations using `http://www.w3.org/2000/svg` are standards identifiers and are not navigational links.
- `WebVitalsReporter` is mounted in the root layout, so every current app route reports LCP, CLS, INP, FCP, and TTFB in production.
- `/api/web-vitals` validates metric payloads and returns `204` for accepted reports.

## Findings requiring follow-up

### Search Console ownership is not verified

`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is present in `frontend/.env.example` but is empty. Add the token supplied by Google Search Console to the deployment environment, redeploy, and complete verification in Search Console.

### LinkedIn destination is generic

`frontend/src/components/FloatingSocials.tsx` and `frontend/src/components/Footer.tsx` currently point LinkedIn to `https://linkedin.com`. Replace this with the studio's actual LinkedIn profile URL or remove the link.

### Local development URL remains HTTP

`frontend/.env.example` contains `NEXT_PUBLIC_BACKEND_URL=http://localhost:5000`. This is appropriate for local backend development. Production should set `NEXT_PUBLIC_BACKEND_URL` to an HTTPS backend URL. The inquiry form upgrades non-local HTTP values to HTTPS at runtime.

### Metric storage is currently server logging

Web Vitals are accepted and logged by the API route. They are not persisted to a database or analytics provider, so trend reporting requires connecting that route to the preferred observability system.

