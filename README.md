# Kimberly's Kreations Website

Lead-generation website for Kimberly's Kreations built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Resend email integration.

## Features

- Responsive single-page marketing site
- Services, featured reel, gallery, process, FAQ, and contact sections
- Accessible lightbox gallery
- Working inquiry form posting to `/api/contact`
- Resend-powered email notifications
- Honeypot + best-effort in-memory rate limit (5 requests / 10 minutes per IP)
- Thank-you and privacy pages

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Resend SDK
- lucide-react icons

## Install and run

1. Install dependencies:

```bash
npm install
```

2. Copy env file and set values:

```bash
cp .env.example .env.local
```

3. Run development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`

## Build for production

```bash
npm run build
npm run start
```

## Image assets

Place files in `public`:

- `public/logo.png` (optional)
- `public/hero.jpg` (optional)
- `public/gallery/1.jpg`, `public/gallery/2.jpg`, etc.

If images are missing, the site uses placeholders/fallback styles.

## Resend setup

1. Create a Resend account and API key.
2. Verify a sending domain/email in Resend.
3. Set environment variables:

- `RESEND_API_KEY`: Your Resend API key.
- `ORDER_TO_EMAIL`: Destination inbox for quote requests.
- `ORDER_FROM_EMAIL`: Verified sender email in Resend (for example `Kimberly's Kreations <quotes@yourdomain.com>`).

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the project in Vercel.
3. Add these environment variables in Vercel project settings:

- `RESEND_API_KEY`
- `ORDER_TO_EMAIL`
- `ORDER_FROM_EMAIL`

4. Deploy.

## Notes

- This site is for inquiries only.
- Rate limiting uses in-memory state and may reset across serverless instances.
