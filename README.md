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
Final patch requires local type checking, production build and live regression testing. Scanned PDFs need OCR (not included). Projects accept links/descriptions, not separate binary attachments. No embedding-based semantic search or seed accounts. School name can be omitted from stored data; this is not a separate private-field storage system. AI input is sent to the configured provider; use synthetic data only for this demo. Production use with minors needs guardian consent where applicable, moderation, data retention policies, stronger server-side validation and rate limits. Public data can be copied or cached externally. Gemini model availability and quota must be verified with your account.

### Sample data and password recovery
The ten sample profiles are fictional school students in grades 6–12. Featured sample status is illustrative, not actual Buildemics verification. Sample profiles are excluded from the sitemap, llms.txt and public API, and use noindex metadata. Real profiles require consent and publication.
For password recovery, allow the deployed origin's `/auth/callback` and the local `http://localhost:3000/auth/callback` in Supabase Authentication URL Configuration. Test recovery with a real email address. No schema migration is needed for this update.

## Final patch
- Original supplied SVG symbol, local favicon and Inter wordmark.
- Readable name + UUID profile paths; old UUID URLs redirect to the current canonical path. No database migration required. Name changes can change the canonical path; old links still resolve by UUID.
- Research and project filtering, empty-section cleanup, public preview, school omission and per-profile Open Graph images.
- Basic email/phone/labeled private-detail redaction before AI processing; not comprehensive PII detection. Do not upload real minors' data in the demo.
- No new dependencies. Run `npm ci` if dependencies are missing, then `npx tsc --noEmit`, `npm audit`, `npm run build`, `npm run start`.
- Verify password recovery in the same browser used to request the email. Supabase email/security settings may require additional configuration.
- Verify old and new profile URLs, OG image endpoint, sitemap, llms.txt, public API, and consent withdrawal. Use two accounts to test RLS and admin-only featured status. Verify mobile widths 320, 375 and 768 px.
- For existing databases, do not rerun schema.sql blindly. Verify the existing policies and column grants match it. No schema changes are introduced here.
- Remaining production work: embedding search, durable rate limits, moderation, granular private-field storage and automated integration tests.
