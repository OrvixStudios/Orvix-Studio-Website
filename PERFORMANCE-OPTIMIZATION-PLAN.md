# Orvix Studio Website Performance Optimization Plan

## Purpose

This document defines the work required to improve loading performance, Core Web Vitals, interaction responsiveness, mobile smoothness, and long-term performance monitoring across the Orvix Studio website.

The current application already uses Next.js App Router, `next/image`, compressed raster assets, lazy loading for the map iframe, passive event listeners, visibility handling for the WebGL canvas, and site-wide Web Vitals reporting. The largest remaining risks come from continuous client-side animation, large interactive sections, broad client component boundaries, and expensive visual effects.

## Performance targets

Measure these targets at the 75th percentile for mobile and desktop separately.

| Metric | Target | Reason |
| --- | ---: | --- |
| Largest Contentful Paint | <= 2.5 s | Main content should become visible quickly. |
| Interaction to Next Paint | <= 200 ms | Taps, clicks, navigation, and controls should respond quickly. |
| Cumulative Layout Shift | <= 0.1 | Content should not move after it appears. |
| First Contentful Paint | <= 1.8 s | The first meaningful pixels should appear promptly. |
| Total Blocking Time | <= 200 ms in lab tests | Main-thread work must remain interruptible. |
| Lighthouse Performance | >= 90 on mobile | Provides a repeatable regression signal. |
| JavaScript transferred on first load | Establish a route budget | Prevents unbounded client-side growth. |

Record the current baseline before changing performance-sensitive code. Use Lighthouse mobile and desktop runs, Chrome DevTools Performance, and a real mid-range Android device on a throttled 4G connection.

## Priority 0 — establish a trustworthy baseline

### 1. Add a repeatable audit command

Create a documented Lighthouse or PageSpeed workflow for `/`, `/services`, `/about-us`, `/careers`, `/faqs`, and `/contact-us`. Run each route in a fresh browser profile with cache disabled for cold-load tests, then run a second pass with a warm cache.

Capture:

- LCP element and its request waterfall.
- INP interaction and the slowest event handler.
- CLS sources and layout shift screenshots.
- JavaScript transfer size and execution time.
- Image transfer size and decoded dimensions.
- Long tasks over 50 ms.
- Number of DOM nodes and active animation loops.

Store baseline results outside the production bundle or in a CI artifact. Do not compare a single local run against field data.

### 2. Define route budgets

Set explicit budgets for initial HTML, JavaScript, fonts, images, and total transferred bytes. Start with budgets based on the baseline, then tighten them after the first optimization pass. Fail CI only after the budget has been validated against the deployment environment.

### 3. Improve Web Vitals observability

`frontend/src/components/WebVitalsReporter.tsx` currently reports metrics from the root layout, which covers all routes. `frontend/src/app/api/web-vitals/route.ts` validates and logs them.

Extend this system to:

- Sample reports so every visitor does not create a request for every metric.
- Include route, device class, connection type, deployment version, and navigation type.
- Persist metrics to the selected analytics or observability system.
- Add rate limiting and payload-size limits to the endpoint.
- Avoid treating server logs as the long-term data store.
- Create dashboards grouped by route and release.

## Priority 1 — reduce homepage main-thread and GPU work

### 4. Optimize the WebGL hero — completed

File: `frontend/src/components/HeroSculptureCanvas.tsx`

The hero initializes WebGL, compiles shaders, tracks pointer movement globally, and renders continuously through `requestAnimationFrame`. This is the highest-risk area for mobile CPU, battery, GPU, INP, and thermal performance.

Completed work:

- The canvas is dynamically imported with SSR disabled and initialized during browser idle time.
- Small screens, reduced-motion users, Save-Data connections, and low-power devices skip WebGL.
- Pointer tracking is scoped to the canvas instead of the global window.
- The existing viewport and document-visibility observers pause rendering when it is not visible.
- WebGL initialization failure paths clean up their canvas listeners.

Remaining validation:

- Capture Lighthouse and real-device measurements before and after deployment.
- Add a static poster if visual review shows that the delayed decorative canvas needs a stronger fallback.

Acceptance criteria:

- The hero heading paints without waiting for WebGL initialization.
- No WebGL context is created on mobile fallback mode.
- The canvas does not render while outside the viewport.
- No global pointer listener remains active after unmount.
- Mobile Lighthouse and real-device INP improve without visual regressions on desktop.

### 5. Remove per-frame React state updates from Services

File: `frontend/src/components/ServicesSection.tsx`

The section calculates scroll progress and calls `setSmoothProgress` inside an animation loop. This can trigger React renders during every frame of a long scrolling section.

Remaining work:

- Keep continuous progress in refs and update CSS transforms directly.
- Update React state only when the active service index changes.
- Keep one scroll-scheduled animation frame at a time.
- Cache section geometry and refresh it only on resize or layout changes.
- Avoid repeated `getBoundingClientRect` calls during every animation step.
- Disable the long scroll runway and smooth interpolation on small screens if it does not improve usability there.
- Respect reduced motion by switching directly to the selected service.
- Verify anchor navigation after changing the scroll calculations.

Acceptance criteria:

- Scrolling does not produce repeated React commits for fractional progress.
- No long task is created by service animation on a mid-range mobile device.
- Service anchor links still land on the intended content.

### 6. Pause the location animation outside the viewport

File: `frontend/src/components/LocationPresenceSection.tsx`

The map cycles through zones on an interval while the section may be below the viewport.

Work items:

- Add an `IntersectionObserver` for the section.
- Run the interval only while the section is visible and the document is active.
- Stop automatic cycling for reduced-motion users.
- Reduce SVG redraw work by isolating the changing marker and label layers.
- Avoid rebuilding large SVG definition trees when only the active zone changes.
- Consider a static map on small screens with explicit controls for switching zones.

Acceptance criteria:

- No interval runs while the map is off-screen.
- Reduced-motion users receive a stable map.
- Switching zones remains keyboard accessible.

## Priority 2 — reduce JavaScript and hydration cost

### 7. Narrow client component boundaries

Several large files are client components even though much of their content is static. Review:

- `frontend/src/components/HeroSection.tsx`
- `frontend/src/components/ServicesSection.tsx`
- `frontend/src/components/LocationPresenceSection.tsx`
- `frontend/src/components/Header.tsx`
- `frontend/src/components/Footer.tsx`
- `frontend/src/components/FAQSection.tsx`
- `frontend/src/components/page/services/page.tsx`
- `frontend/src/components/page/about-us/page.tsx`
- `frontend/src/components/page/careers/page.tsx`

Split static headings, copy, lists, SVG backgrounds, and structured content into server components. Keep only menus, forms, accordions, animation controllers, and map controls in client components.

Acceptance criteria:

- Initial route JavaScript decreases after each split.
- Server-rendered content remains available with JavaScript disabled.
- Interactive controls retain keyboard and screen-reader behavior.

### 8. Reduce dependency and icon overhead

Review `lucide-react` imports and ensure icons are imported individually, as they currently appear to be. Avoid adding animation libraries for effects already implemented with CSS or browser APIs. Keep the Web Vitals implementation dependency-free unless an analytics provider requires a package.

### 9. Defer non-critical client features

Load secondary interactive features after first paint where appropriate:

- Floating social controls.
- Animated counters.
- Below-fold FAQ interactions.
- Map controls.
- Decorative animation layers.

Do not defer the primary navigation, hero text, primary CTA, or route-specific heading.

## Priority 3 — improve image, font, and media delivery

### 10. Audit image priorities and dimensions

Review every `priority` image in:

- `frontend/src/components/Header.tsx`
- `frontend/src/components/page/contact-us/page.tsx`
- `frontend/src/components/page/services/page.tsx`
- `frontend/src/components/page/about-us/page.tsx`
- `frontend/src/components/page/careers/page.tsx`

Only the route's actual above-the-fold image should be high priority. Keep below-the-fold images lazy. Ensure every responsive image has accurate `sizes`, width, height, or a stable `fill` container so it cannot cause CLS.

Use AVIF and WebP output where supported through Next Image configuration. Generate source variants close to their rendered sizes instead of shipping a single large source to every viewport.

Current large public assets that should be reviewed include:

- `frontend/public/home-hero.png`
- `frontend/public/contact-hero.png`
- `frontend/public/hero.png`
- `frontend/public/map.png`
- `frontend/public/secp.png`
- `frontend/public/overview.png`

### 11. Review unused media

`frontend/public/videos/hero-video.mp4` is approximately 1.75 MB. Confirm whether it is referenced. If unused, remove it from the public deployment. If used, add a poster, avoid downloading it on mobile unless needed, and provide an appropriate compressed encoding and preload strategy.

### 12. Reduce font cost

File: `frontend/src/app/layout.tsx`

The app loads Plus Jakarta Sans, Space Grotesk, and JetBrains Mono with multiple weights. Review the rendered usage and remove unused weights or families. Consider self-hosting the exact subsets used by the site to control caching and transfer size.

Acceptance criteria:

- Fonts do not block the first contentful paint.
- No unexpected font swap changes layout dimensions.
- The number of font files requested on the homepage is reduced.

## Priority 4 — reduce paint and compositing work

### 13. Audit expensive CSS effects

Search the component tree for repeated `backdrop-blur`, large shadows, animated gradients, and continuous opacity or transform animations. These are concentrated in the header, buttons, hero, map, and cards.

Work items:

- Keep blur effects away from large full-screen surfaces.
- Use simpler backgrounds on mobile.
- Prefer transform and opacity animations over layout, filter, and shadow animations.
- Add reduced-motion styles for non-essential decorative animations.
- Avoid animating elements that contain large SVG subtrees.

### 14. Reserve layout space for all async content

Check the page loader, dynamic hero, map, iframe, forms, and responsive navigation for layout shifts. Every image, iframe, and canvas should have a stable container size before content loads.

Use the CLS diagnostic to identify real shifting elements rather than relying only on static inspection.

## Priority 5 — network and caching configuration

### 15. Configure long-lived asset caching

Verify that the deployment serves hashed Next static assets with immutable caching. Add explicit cache headers only for stable public assets where the deployment platform does not already provide them. Do not cache HTML, forms, or Web Vitals responses as immutable.

### 16. Review API behavior

The Web Vitals endpoint and inquiry endpoint should:

- Return quickly without unnecessary middleware.
- Reject oversized or malformed payloads.
- Avoid verbose production logging.
- Use a persistent store only if metrics are needed for reporting.
- Return the correct CORS policy for the deployed frontend.

### 17. Remove unnecessary client redirects

Keep `/contact` as a permanent compatibility redirect to `/contact-us`, but ensure internal links use the canonical slug directly. Avoid chains involving trailing slashes or multiple legacy routes.

## Priority 6 — testing and regression protection

### 18. Add performance checks to the release process

For every performance-sensitive change:

1. Run production build.
2. Run lint and TypeScript checks.
3. Run Lighthouse on the homepage and every indexable route.
4. Test a cold load on throttled mobile network.
5. Test keyboard navigation and reduced-motion mode.
6. Test WebGL fallback and no-JavaScript content visibility.
7. Compare bundle, image, font, and long-task deltas against the baseline.

### 19. Test real devices

Use at least one mid-range Android device and one iPhone-sized viewport. Verify:

- First load and repeat navigation.
- Hero scrolling and pointer interaction.
- Services section scrolling.
- Map section behavior.
- Contact form interaction.
- Menu opening and closing.
- Reduced motion.
- Save-Data or slow-connection behavior.

### 20. Define completion criteria

Performance work is complete when:

- Mobile LCP, INP, and CLS meet the targets above on representative routes.
- No route depends on a decorative animation for its first meaningful content.
- Continuous animation pauses outside the viewport.
- Initial JavaScript and font requests have documented budgets.
- Image requests use responsive formats and correct priority.
- Web Vitals are stored or exported to a system that supports trend analysis.
- Lighthouse results and field metrics are reviewed after deployment.

## Suggested implementation sequence

1. Capture Lighthouse and real-device baselines.
2. Add the WebGL static fallback and device gating.
3. Remove per-frame React state updates from Services.
4. Pause the location map when hidden.
5. Split static content from large client components.
6. Correct image priority, formats, and responsive sizes.
7. Reduce font families and weights.
8. Simplify mobile visual effects.
9. Add metric sampling, persistence, and dashboards.
10. Add CI performance budgets and repeat the field tests.
