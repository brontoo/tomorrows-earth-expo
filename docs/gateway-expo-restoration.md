# Gateway and Expo restoration

## Route and dependency audit

The feature branch starts at `ed3ba75` on `feature/img2threejs-abu-dhabi`, which contains the latest integrated Seven Emirates player from `main` (`c424f15`) plus the scientific inspection and restoration routes. This preserves both experiments without merging unrelated work.

The historical `codex/gateway-login-regeneration` head, `33aca548`, contains the former Gateway and the complete Expo `Home.tsx`. Its Home matches `1a6e1a2`, the last homepage revision before `df43163` replaced it with the travel book. The historical root had competing route declarations. The Gateway was book-branded, used retired Eco Train wording, and sent Expo visitors to the dashboard. Its component and styles are the foundation of the current login page and do not need to be loaded on the new Gateway.

On the integration base, both `/` and `/eco-journey` render the continuous frame book, which permits guest browsing and links to sign-in where participation requires it. The current player, Abu Dhabi world and experiment routes remain intact. The Expo moves to `/expo` behind the shared session provider. Login carries an internal destination and refreshes the server session after successful sign-in. The role-aware dashboard remains independent.

The original homepage uses HeroSection with PremiumCountdown, the leaf background, shared navigation, ValueProposition, event and mission content, student/community stats, and live weather, observances, news and wildlife. The routes for the Innovation Hub, submission, voting, Journey Cinema and resources still exist. The site has both a historical 2026 countdown fallback and an administrator-managed Event Settings record. The 2027 seed is sample season data and is not used as approval for a public countdown. The Expo reads only the date and submission deadline from the existing settings. Future approved dates activate the original countdown. A date-only record counts down to the start of that calendar day in Abu Dhabi.

## Result and verification

| Route | Result |
| --- | --- |
| `/` | Always offers both experiences. Guest Expo links carry `redirectTo=%2Fexpo`. |
| `/login`, `/signup` | Explicit destinations persist through sign-in or registration via a server session. Internal-only destination validation rejects external URLs and auth loops. |
| `/expo` | Waits for the shared auth provider. Guests are directed to sign-in. The original Expo Hero, PremiumCountdown, event cards, community stats, Value Proposition, environmental panels, mission and footer are restored. Categories link to the existing Innovation Hub and students can open the existing submission form. |
| `/eco-journey` | Keeps guest book access and adds an All Experiences link. The original book implementation and world assets are used. |
| `/dashboard` | Waits for auth and dispatches to the existing role dashboard. |

The Gateway uses two local WebP images (about 110 KiB total). The workshop image is generated artwork and the Seven Emirates image is a crop of the existing Abu Dhabi book artwork. Initial Gateway navigation does not request Three.js, GLBs, gesture runtime or book frame packages. Open-Meteo, existing news and wildlife integrations continue to power the Expo’s environmental panels. The recurring observances use their UN calendar dates in Abu Dhabi without a third-party calendar key.

Run the route and schedule unit tests with `npm test -- server/gatewayExpo.test.ts`. For browser QA, serve the Vercel-equivalent Preview build and pass the matching original frame media directory to the Playwright harness.

```sh
VERCEL_ENV=preview node scripts/build-book-production.mjs
npm run preview -- --host 0.0.0.0 --port 4298
python scripts/qa-gateway-expo.py --output /tmp/gateway-qa --frames /path/to/original-book-release
```

Chromium exercised guest and session-backed navigation with local API fixtures and original frame packs. It checked dashboard routing for admin, teacher and student, protected access for the public role, a future schedule in a teacher fixture, three submission entry routes, chapter selection and the return links. The layout runs included 1440, 768, 390 and 320 CSS pixel widths, keyboard focus and reduced motion. Fixture accounts and dates are test data.

[Desktop Gateway](./gateway-qa/gateway-desktop.jpg) · [Mobile Gateway](./gateway-qa/gateway-mobile.jpg) · [Expo sign-in](./gateway-qa/login.jpg) · [Restored Expo](./gateway-qa/expo.jpg) · [Seven Emirates book](./gateway-qa/gaming.jpg)

The Vercel-equivalent build and focused tests passed. The full suite recorded 207 passing tests and three pre-existing project-submission reviewer failures. TypeScript reported the five baseline diagnostics in the admin dashboard, EcoGuide, server SDK and seed script.
