# Advocate District Court Azamgarh — Next.js UI

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and run:
   ```bash
   npm install
   cp .env.example .env.local
   npm run dev
   ```
3. Open http://localhost:3000

## Pages
- `/` Home page
- `/about` About Us
- `/contact` Contact and inquiry form
- `/admin/login` Admin login mock UI
- `/admin/dashboard` Admin dashboard UI

## MongoDB inquiry form
Set `MONGODB_URI` in `.env.local`. The contact form POSTs to `/api/inquiries` and stores inquiries in MongoDB.

## Important before production
- Replace the demo advocate photo placeholders with the client's approved photograph.
- Replace sample phone, email, testimonials and qualifications with verified information.
- Implement proper admin authentication, password hashing, secure sessions/cookies, authorization middleware and dashboard data loading. The included login is a UI/demo flow, not production-grade authentication.
- Add validation, spam protection, privacy notice and HTTPS.
