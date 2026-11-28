# Hasan Portfolio
Database-free Next.js portfolio with Cloudinary-backed media and project manifest.

## Setup
1. Copy `.env.example` to `.env.local`.
2. Add Cloudinary cloud name, API key and API secret.
3. Set a strong `ADMIN_PASSWORD` and random `ADMIN_SESSION_SECRET`.
4. Run `npm install` and `npm run dev`.

## Deploy
Import this repository into Vercel. Add all environment variables from `.env.example` (except optional site URL) and deploy.

## Admin
Open `/admin`. Upload images/videos, add project details, then save. Media and the JSON project manifest are stored in Cloudinary. No SQL or NoSQL database is used.

Never expose Cloudinary API secret or admin secrets as `NEXT_PUBLIC_*` variables.
