# Supabase Setup Guide for GarageOS

This guide will help you set up Supabase for the GarageOS platform.

## Prerequisites

- A Supabase account ([sign up here](https://supabase.com))
- Node.js 18+ installed
- Basic knowledge of SQL

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **"New Project"**
3. Fill in the project details:
   - **Name**: `GarageOS` (or your preferred name)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Select the region closest to your users
   - **Pricing Plan**: Free tier works for development
4. Click **"Create new project"**
5. Wait 2-3 minutes for the project to initialize

## Step 2: Get Your Credentials

1. In your Supabase project dashboard, go to **Settings > API**
2. Copy the following values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret!)

## Step 3: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` and add your Supabase credentials:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
```

3. Generate a JWT secret:
```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Add it to `.env.local`:
```bash
JWT_SECRET=your-generated-secret-here
```

## Step 4: Run Database Migrations

### Option A: Using Supabase Dashboard (Recommended for first-time setup)

1. Go to **SQL Editor** in your Supabase dashboard
2. Click **"New Query"**
3. Copy the contents of `supabase/migrations/001_initial_schema.sql`
4. Paste into the SQL Editor
5. Click **"Run"** (or press `Ctrl+Enter`)
6. Wait for the migration to complete

### Option B: Using Supabase CLI (Recommended for ongoing development)

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Login to Supabase:
```bash
supabase login
```

3. Link your project:
```bash
supabase link --project-ref your-project-ref-id
```
   (Find your project ref ID in Settings > General)

4. Run migrations:
```bash
supabase db push
```

## Step 5: Setup Storage Buckets

1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `supabase/setup-storage.sql`
3. Paste and run it
4. Verify buckets were created:
   - Go to **Storage** in the sidebar
   - You should see buckets: `job-photos`, `customer-documents`, `invoices`, etc.

## Step 6: Seed Database (Optional)

To populate your database with sample data:

```bash
npx tsx scripts/seed.ts
```

This creates:
- 2 organizations
- 2 admin users
- 3 technicians
- 5 customers
- 6 sample jobs

## Step 7: Verify Setup

1. Start your development server:
```bash
npm run dev
```

2. Check the health endpoint:
```bash
curl http://localhost:3000/api/health
```

3. You should see Supabase connection status in the response

## Storage Buckets Overview

The following storage buckets are created:

| Bucket | Public | Purpose |
|--------|--------|---------|
| `job-photos` | Yes | Before/after service photos |
| `customer-documents` | No | Customer ID, insurance docs |
| `invoices` | No | Digital invoices |
| `parts-images` | Yes | Parts catalog images |
| `vehicle-photos` | Yes | Vehicle photos |
| `insurance-documents` | No | Insurance claim documents |
| `warranty-documents` | No | Warranty claim documents |

## Row Level Security (RLS)

All tables have RLS enabled for security. Policies are configured to:
- Restrict access to organization-scoped data
- Allow users to only see data from their organization
- Enable public access for certain storage buckets

## Using Supabase in Your Code

### Client Components

```typescript
import { createSupabaseClient } from "@/lib/supabase/client"

export default function MyComponent() {
  const supabase = createSupabaseClient()
  
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
}
```

### Server Components / Server Actions

```typescript
import { createSupabaseServerClient } from "@/lib/supabase/server"

export default async function MyServerComponent() {
  const supabase = await createSupabaseServerClient()
  
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
}
```

### Storage Operations

```typescript
import { uploadFile, getPublicUrl } from "@/lib/supabase/storage"
import { STORAGE_BUCKETS } from "@/lib/supabase/storage"

// Upload a file
const file = new File([...], "photo.jpg", { type: "image/jpeg" })
await uploadFile(STORAGE_BUCKETS.JOB_PHOTOS, "job-123/photo.jpg", file)

// Get public URL
const url = await getPublicUrl(STORAGE_BUCKETS.JOB_PHOTOS, "job-123/photo.jpg")
```

## Troubleshooting

### "Missing Supabase environment variables"
- Check that `.env.local` exists and has the correct values
- Restart your development server after adding environment variables
- Verify the variable names match exactly (case-sensitive)

### "relation does not exist"
- Run the database migrations (Step 4)
- Check that migrations completed successfully
- Verify you're using the correct database

### "permission denied for table"
- Check that RLS policies are set up correctly
- Verify you're using the correct authentication
- Check that your user has the right organization access

### Storage upload fails
- Verify storage buckets are created (Step 5)
- Check storage policies are set up
- Verify file size is within limits (50MB default)

## Next Steps

1. **Review the schema**: Check `sql/schema.sql` and `sql/schema-extended.sql`
2. **Set up authentication**: Configure Supabase Auth if needed
3. **Configure webhooks**: Set up webhooks for real-time updates
4. **Set up backups**: Configure automatic backups in Supabase dashboard

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Storage Guide](https://supabase.com/docs/guides/storage)

## Support

If you encounter issues:
1. Check the [Supabase Status Page](https://status.supabase.com)
2. Review [Supabase Discord](https://discord.supabase.com)
3. Check project issues on GitHub

