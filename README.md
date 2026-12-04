# Raj Vaghela portfolio

Next.js portfolio for Raj Vaghela, AI Systems Engineer at Kordin Labs. Includes commercial experience, personal and academic projects, an updated CV, and a profile guide.

## Development

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npx tsc --noEmit` and `npm run build` before publishing.

## Portfolio chat

The chat calls Vercel AI Gateway from the server. Vercel deployments can use project OIDC. For local development, use a Vercel development token or set `AI_GATEWAY_API_KEY` in `.env.local`. The optional `PORTFOLIO_CHAT_MODEL` setting overrides the default Gateway model, `google/gemini-2.5-flash-lite`.

The model receives recent chat turns and public portfolio facts. Chat history lives in the open page, and the app does not save it. The server bounds input, output and model calls per warm instance.

## Content

- `lib/profile.ts`: current professional facts and selected projects. Used by the project views and profile guide.
- `components/portfolio-content.tsx`: introduction, experience and education.
- `public/cv.pdf`: public CV. This copy omits the phone number.
- `public/skills.json`: visual skill marquee.
- `app/layout.tsx`: page metadata, canonical URL and Person structured data.

Set `NEXT_PUBLIC_IMAGE_URL` to the existing profile image URL. The legacy `NEXT_PUBLIC_GOOGLE_DRIVE_IMAGE_URL` is also supported. If no image is configured, initials are shown. CV links use the bundled PDF; the legacy external resume URL no longer overrides it.

## Publishing

Keep the current production domain and image configuration when deploying. Git branches provide a reviewable change; merging to the configured production branch may trigger Vercel deployment. Check desktop and mobile views, the profile guide, project dialog and CV download before merging.

Portfolio descriptions distinguish commercial work from prototypes. Add performance or impact metrics only with a reproducible baseline and measurement period.

## Development plan and licensing review

See [ROADMAP.md](ROADMAP.md) for candidate engineering tasks and validation criteria. The repository is public, but a top-level accepted open-source licence has not been selected. Before adding one, confirm the rights to any code, CV content and media, and whether there are at least 20 hours of work genuinely planned for this portfolio.
