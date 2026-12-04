# Buildemics — AI-Powered Student Public Directory

A full-stack student discovery platform built for the Buildemics Tech Intern Assignment. The application enables students to transform their resumes and research projects into structured, editable and publicly discoverable profiles using generative AI.

## Live Demo

- **Live Application:** https://buildemics-student-directory-1q3z.vercel.app/
- **Video Walkthrough:** https://drive.google.com/file/d/1n2wBR8YDXCkXxtl14pTkNDlZvfladLos/view?usp=sharing
- **Application Access:** Open registration

## Features

### Student Experience

- Email-based authentication and registration.
- Password recovery and protected student dashboard.
- PDF resume upload and project information input.
- Gemini-powered structured profile generation.
- Editable student information, skills, research and projects.
- Profile preview before publishing.
- Explicit public consent with the ability to withdraw consent.
- Optional school-name omission for privacy.

### Public Directory

- Interactive student profile cards.
- Search by student name, skills, subjects and projects.
- Grade-based filtering.
- Featured Buildemics Researcher badges.
- Priority placement for featured researchers.
- Individual public profiles with readable URLs.
- Profile sharing and Open Graph preview images.
- Ten fictional sample profiles representing students in grades 6–12.
- Responsive interface using Buildemics brand colours and Inter typography.

### SEO and LLM Discoverability

- Server-rendered public directory and profile pages.
- Schema.org Person JSON-LD structured data.
- Canonical profile URLs.
- Dynamic sitemap.xml.
- Robots.txt and llms.txt.
- Public JSON API.
- Open Graph metadata and profile preview images.

These features provide a foundation for search engine and AI-assisted discovery. Actual indexing by external platforms is not guaranteed.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS, CSS |
| Backend | Next.js Route Handlers, Node.js |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Database Security | Row-Level Security and column grants |
| Generative AI | Google Gemini API |
| PDF Extraction | PDF.js |
| Data Validation | Zod |
| Deployment | Vercel |
| Version Control | Git and GitHub |

## System Architecture

```mermaid
flowchart TD
    A[Student Browser] --> B[Next.js Application]
    B --> C[Supabase Authentication]
    B --> D[Profile Generation API]
    D --> E[PDF.js Text Extraction]
    E --> F[Basic Sensitive Data Redaction]
    F --> G[Gemini API]
    G --> H[Zod Validation]
    H --> I[Editable Profile]
    I --> J[Consent and Publication]
    J --> K[Supabase PostgreSQL]
    K --> L[Server-Rendered Public Directory]
    L --> M[Public Student Profiles]
    L --> N[SEO and LLM Discovery]
```

The application uses Next.js as a unified frontend and backend framework. Supabase provides authentication, persistent storage and database-level access control.

Resume text and project descriptions are processed through the generation API. Gemini converts unstructured information into structured profile data, which is validated using Zod before being presented to the student for review.

Profiles become publicly accessible only after the student explicitly consents and publishes them.

## Local Installation

### Prerequisites

- Node.js 22
- npm
- Supabase account
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Hemanth-CodeCrafter/buildemics-student-directory.git
cd buildemics-student-directory
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure Supabase

Create a Supabase project and execute `schema.sql` in the SQL Editor for a fresh database.

Enable email authentication and configure the appropriate authentication URLs.

For an existing database, review its policies and column grants before applying schema changes.

### 4. Configure environment variables

Create `.env.local` using `.env.example` as a reference.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Never commit `.env.local` or private API credentials.

### 5. Run the development server

```bash
npm run dev
```

Open http://localhost:3000.

### 6. Production build

```bash
npx tsc --noEmit
npm audit
npm run build
npm run start
```

## Deployment

The application is deployed on Vercel.

To deploy another instance:

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables.
3. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
4. Configure Supabase Authentication Site URL and allowed redirect URLs.
5. Deploy the application.

The Next.js output file tracing configuration explicitly includes PDF.js worker assets required for server-side PDF extraction on Vercel.

For password recovery, allow the local and production `/auth/callback` URLs in Supabase Authentication URL Configuration.

## Featured Researcher Management

The Buildemics Researcher designation is controlled through an administrator-managed database flag.

An administrator can feature an eligible student using the Supabase SQL Editor:

```sql
UPDATE public.profiles
SET featured = true
WHERE id = 'USER_UUID';
```

Database column grants restrict ordinary students from assigning themselves featured status.

## Privacy and Security

- Explicit opt-in is required for public profile visibility.
- Students can withdraw consent at any time.
- Protected dashboard and ownership-based database policies.
- Row-Level Security restricts unauthorised profile modifications.
- Original uploaded resume files are not retained.
- Basic email, phone and labelled private-information redaction before AI processing.
- Server-side Gemini API credentials.
- Project URLs are treated as text rather than automatically fetched.
- School information can be omitted from stored profile data.

Publicly published information may be copied or cached by external services. Basic redaction is not comprehensive personally identifiable information detection.

## Sample Data

The directory contains ten fictional school student profiles representing grades 6–12.

Featured sample statuses are illustrative and do not represent actual Buildemics programme participation.

Sample profiles are excluded from the sitemap, llms.txt and public JSON API, and use noindex metadata.

Use fictional student information when evaluating the application.

## Testing Checklist

- Registration, login, logout and protected dashboard.
- Resume upload and AI profile generation.
- Project description input.
- Editing and publishing generated profiles.
- Search and grade filtering.
- Featured researcher prioritisation.
- Consent withdrawal and public profile removal.
- Individual profile URLs and sharing.
- Sitemap, structured data and llms.txt.
- Mobile responsiveness.
- Password recovery.
- Invalid file handling and AI error handling.
- Cross-account ownership and featured-column restrictions.
- Production build and deployed PDF generation.

## Known Limitations

- Scanned and image-based resumes require OCR, which is not currently included.
- Project information supports descriptions and links rather than separate binary attachments.
- Search uses conventional filtering rather than semantic embeddings.
- School omission does not provide a separate private-field storage system.
- Automated integration testing and persistent API rate limiting are not included.
- Gemini availability and performance depend on provider quotas.
- External search engine and AI indexing cannot be guaranteed.

Production use involving minors would require appropriate guardian consent, moderation, comprehensive privacy safeguards, retention policies and stronger abuse prevention.

## Future Improvements

- Semantic search using vector embeddings.
- Granular field-level privacy and visibility controls.
- Dedicated administrator dashboard for researcher verification.
- Automated end-to-end testing and persistent API rate limiting.
- Improved accessibility, OCR and AI extraction accuracy.

## Author

**Hemanth Kumar**

Developed as part of the Buildemics Tech Intern Assignment.
