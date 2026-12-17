# Raj Vaghela portfolio

Next.js portfolio for Raj Vaghela, AI Systems Engineer at Kordin Labs. Includes commercial experience, personal and academic projects, an updated CV, and a profile guide.

## Development

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck` and `npm run build` before publishing.

## Portfolio chat

The chat calls Vercel AI Gateway from the server. Vercel deployments can use project OIDC. For local development, use a Vercel development token or set `AI_GATEWAY_API_KEY` in `.env.local`. The default model is `google/gemini-2.5-flash`, and the Gateway falls back to `google/gemini-2.5-flash-lite` if it fails. The optional `PORTFOLIO_CHAT_MODEL` setting overrides the default.

The model receives recent chat turns and public portfolio facts. Chat history lives in the open page, and the app does not save it. The server bounds input, output and model calls per warm instance.

## How the page loads

The home page is a Server Component and is prerendered as static HTML. Only the parts that need the browser ship JavaScript:

- `components/portfolio-dialogs.tsx`: the contact, chat and projects dialogs. Their code loads when the browser is idle after the page has loaded, or earlier when a visitor points at or focuses a button that opens one (`DialogButton` in `components/portfolio-actions.tsx`).
- `components/mobile-drawer.tsx`: the phone layout's swipe gesture. The drawer itself (`components/drawer-sheet.tsx`) loads in the background on phones only.
- `components/glass-optics.tsx`: the refraction effect. The server renders a CSS version of the glass. `lib/glass-scheduler.ts` starts the real effect after the load event, one surface per idle period, visible surfaces first. Surfaces in the hidden layout never start.
- `components/profile-image.tsx`: the portrait. Each layout preloads and downloads only its own copy, and the photo is never hidden while JavaScript loads.

## Content

- `lib/profile.ts`: current professional facts and selected projects. Used by the project views and profile guide.
- `components/portfolio-content.tsx`: introduction, experience and education.
- `public/cv.pdf`: public CV. This copy omits the phone number.
- `app/layout.tsx`: page metadata, canonical URL and Person structured data.

Set `NEXT_PUBLIC_IMAGE_URL` to the existing profile image URL. The legacy `NEXT_PUBLIC_GOOGLE_DRIVE_IMAGE_URL` is also supported. If no image is configured, initials are shown. CV links use the bundled PDF; the legacy external resume URL no longer overrides it.

## Publishing

Keep the current production domain and image configuration when deploying. Git branches provide a reviewable change; merging to the configured production branch may trigger Vercel deployment. Check desktop and mobile views, the profile guide, project dialog and CV download before merging.

Portfolio descriptions distinguish commercial work from prototypes. Add performance or impact metrics only with a reproducible baseline and measurement period.
