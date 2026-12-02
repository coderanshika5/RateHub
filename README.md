# RateHub — Store Rating Management System
Roxiler Systems full-stack internship challenge. Original Vendora-inspired pink/lavender interface.

## Setup
Requires Node.js 20+ and PostgreSQL. Create a database named `ratehub` (or use a hosted PostgreSQL database such as Neon). In `server`, copy `.env.example` to `.env`, configure DATABASE_URL, set a unique JWT_SECRET (generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`), and set admin credentials. Never commit `.env`.

```sh
cd server
npm install
npm run seed
npm run dev
```
In another terminal:
```sh
cd client
npm install
npm run dev
```
Open http://localhost:5173. Sign in using the administrator credentials configured in `.env`. Create a store owner in Users, then assign that owner when creating a store. Register a normal user via the sign-in page. Sign in as that user to rate stores; sign in as the owner to view reviews.

## Architecture
React/Vite → Express REST API → PostgreSQL using parameterized pg queries. JWT bearer authentication, bcrypt password hashes, Zod validation, Helmet, login rate limits. Database constraints enforce one rating per user/store, integer scores 1–5, and one store per owner. Average ratings are computed dynamically. Sorting/filtering is client-side for the small challenge dataset. Admin can create owners; unassigned owners see an empty dashboard. Public registration always creates USER accounts. Store role is not applicable to store records.

## Manual acceptance checks
- Register a user; reject short names, invalid email, weak passwords and duplicate email.
- Sign in with each role; reject incorrect passwords and unauthorized API access.
- Admin: create users and owner, create store, filter and sort listings, view user details and counts.
- User: search and sort stores, submit 1–5 rating, modify it; verify count does not increase on modification.
- Owner: verify only own store reviewers and average rating appear.
- Change password and verify new credentials; sign out.
- Verify layout at desktop and mobile widths.

## Deployment
Deploy server to Render (root `server`, build `npm install`, start `npm start`); run seed against the production database once from a trusted terminal. Set DATABASE_URL, JWT_SECRET and CLIENT_URL. Deploy client to Netlify/Vercel (root `client`, build `npm run build`, output `dist`); set VITE_API_URL to deployed API URL ending `/api`. Do not publish production admin credentials; provide temporary reviewer credentials privately.

## Verification status
Source generated for the challenge; run the setup and acceptance checks before submission. No live deployment is included.
