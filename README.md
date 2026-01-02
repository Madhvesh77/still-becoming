# Still Becoming

A private, calm, aesthetic digital diary web application.

## Philosophy

- Private and intentional
- No gamification, analytics, or streaks
- Minimal UI, slow and deliberate
- Aesthetic over features

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Postgres)
- **Auth**: Optional (not implemented yet)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor in your Supabase dashboard
3. Run the schema from `supabase/schema.sql`
4. Copy your project URL and anon key from Settings > API

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### MVP

- **Daily Entry**: Write one text entry per day
- **Date Selection**: Write for any date, defaults to today
- **Optional Title**: Add a title to your entry if desired
- **Auto-Save**: Entries persist to Supabase
- **Update Existing**: Editing a date updates the existing entry

### What's NOT Included

- No analytics, mood tracking, or tags
- No weekly/monthly views
- No export functionality (yet)
- No authentication (yet)
- No rich text editor

## Project Structure

```
/app
  /write          - Write page for creating/editing entries
  layout.tsx      - Root layout
  page.tsx        - Home page
  globals.css     - Global styles

/lib
  supabase.ts     - Supabase client configuration
  entries.ts      - Server actions for CRUD operations

/supabase
  schema.sql      - Database schema
```

## Database Schema

```sql
entries
  - id (uuid)
  - date (date, unique)
  - title (text, nullable)
  - content (text)
  - created_at (timestamp)
  - updated_at (timestamp)
```

## Design Principles

- Dark, calm color palette
- Generous spacing and breathing room
- No unnecessary UI elements
- Simple, readable code
- Minimal abstractions

## Future Considerations

- User authentication
- Weekly/monthly views
- Export functionality
- Simple search

---

Built with intention, not features.
