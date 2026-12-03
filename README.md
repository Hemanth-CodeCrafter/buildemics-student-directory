# Buildemics Student Directory

## Setup (Node 22)
1. Create a Supabase project. Run `schema.sql` once in its SQL editor.
2. Copy `.env.example` to `.env.local`. Fill in project URL, anon/publishable key, Gemini key and model.
3. Run `npm install`, `npm run dev`. Open http://localhost:3000.
4. Create a test account. Confirm email if required, then sign in. Use only fictional data.
5. Enable consent, upload a text-based PDF or enter project descriptions, generate, review, publish.
6. To feature a verified account, use SQL editor: `update public.profiles set featured=true where id='USER_UUID';`.
7. Run `npm run build` before deployment. Push to GitHub and import in Vercel; set all environment variables, including production site URL. Configure Supabase Auth site URL and allowed redirects.

## Architecture
Next.js App Router, Supabase Auth and RLS, PostgreSQL JSONB, PDF.js text extraction, Gemini REST API and Zod. Public pages use an anonymous database client and explicit consent/published filters. Original files are not retained. Project URLs are treated as text, not fetched. The database protects the featured flag with column grants. Public pages use dynamic server rendering, Person JSON-LD, canonical metadata, sitemap, robots and llms.txt. Indexing by third parties is not guaranteed.

## Test checklist
- Sign up, login, logout; protected dashboard.
- Generate from a text-based PDF and project text; edit and publish.
- Search by name, skill, subject, grade and project.
- Set a featured flag as admin; confirm it sorts first.
- Withdraw consent; verify direct URL returns 404 and sitemap/llms.txt no longer include it.
- Check mobile layout and production build; test invalid files and AI errors.
- Use separate accounts to verify ownership and featured-column restrictions.

## Limitations
Generated source has not been dependency-installed, compiled or tested against live services in the authoring environment. Scanned PDFs need OCR (not included). Projects accept links/descriptions, not separate binary attachments. No semantic search, seed accounts, custom OG images or per-field privacy. AI input is sent to the configured provider; use synthetic data only for this demo. Production use with minors needs guardian consent where applicable, moderation, data retention policies, stronger server-side validation and rate limits. Public data can be copied or cached externally. Gemini model availability and quota must be verified with your account.
