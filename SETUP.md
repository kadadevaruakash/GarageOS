# GarageOS MVP - Setup Guide for POC

This guide walks you through setting up GarageOS for demonstration to stakeholders.

## Prerequisites

- Node.js 18+ 
- A Supabase account (free tier works fine)
- 10 minutes to set up

## Step 1: Clone Repository

\`\`\`bash
git clone <your-repo-url>
cd garageos
npm install
\`\`\`

## Step 2: Setup Supabase (Critical)

### 2.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Enter project name (e.g., "GarageOS-POC")
4. Set a strong password
5. Select your region (closest to you)
6. Wait for project to initialize (2-3 minutes)

### 2.2 Get Your Credentials
1. Go to **Settings > API** in your Supabase project
2. Copy the **Project URL** → save as \`NEXT_PUBLIC_SUPABASE_URL\`
3. Copy the **anon public key** → save as \`NEXT_PUBLIC_SUPABASE_ANON_KEY\`
4. Copy the **service_role key** → save as \`SUPABASE_SERVICE_ROLE_KEY\`

### 2.3 Load Database Schema
1. In Supabase, go to **SQL Editor**
2. Click **New Query**
3. Open \`sql/schema.sql\` from this repo and copy the entire SQL
4. Paste into the SQL Editor
5. Click **RUN** (wait 10-15 seconds)

Verify it worked: You should see tables in the **Table Editor** on the left sidebar.

## Step 3: Setup Environment Variables

Create \`.env.local\` file in the project root:

\`\`\`bash
# Supabase (REQUIRED - Get these from Step 2.2)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...

# Auth (Required - Generate a random string)
JWT_SECRET=your-super-secret-key-must-be-at-least-32-characters-long

# Optional - For Vercel Deployment
NEXTAUTH_URL=http://localhost:3000

# Optional - WhatsApp Integration (leave blank for demo)
META_WHATSAPP_PHONE_NUMBER_ID=
META_WHATSAPP_ACCESS_TOKEN=
META_WHATSAPP_VERIFY_TOKEN=
META_WHATSAPP_APP_SECRET=

# Optional - Razorpay Integration (leave blank for demo)
RAZORPAY_KEY_ID=
RAZORPAY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
\`\`\`

## Step 4: Seed Demo Data

Run the seed script to populate demo data (organizations, technicians, customers, jobs):

\`\`\`bash
npx tsx scripts/seed.ts
\`\`\`

You should see output like:
\`\`\`
✓ Created organizations
✓ Created users
✓ Created technicians
✓ Created customers
✓ Created jobs
✓ Created sample payments
✓ Database seeded successfully!
\`\`\`

## Step 5: Run Locally

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Credentials

After seeding, use these credentials:

### Admin Login
- **URL**: [http://localhost:3000/auth/admin/login](http://localhost:3000/auth/admin/login)
- **Email**: admin@garage1.com
- **Password**: (any password - mocked auth)

### Technician Login
- **URL**: [http://localhost:3000/auth/tech/login](http://localhost:3000/auth/tech/login)
- **Phone**: 9876543220
- **Name**: Rajesh Kumar

## Recommended POC Demo Flow

### Admin Demo (5 minutes)
1. Login as admin
2. Show Dashboard → Metrics (Open Jobs, Pending Approvals, Unpaid Invoices)
3. Click "Create Job" → Fill in vehicle details and assign to technician
4. Navigate to Jobs section → Show job list with status
5. Show Technicians section → Display technician availability and ratings
6. Show AMC section → Upcoming maintenance contracts
7. Show Payments section → Track payment status

### Technician Demo (5 minutes)
1. In new browser tab, login as technician (9876543220)
2. Show "My Jobs" → List of assigned jobs
3. Click a job → Show job details (customer info, vehicle, estimate)
4. Show Status flow: "On Route" → "Started" → "Completed"
5. Show "Request Payment" button (demonstrates payment flow)
6. Show offline badge → Demonstrates offline-first capability
7. Show Earnings section → Monthly earnings dashboard

### End-to-End Demo (10 minutes)
1. Start with Admin dashboard
2. Create a new job and assign to technician
3. Switch to Technician app → Show real-time update
4. Update job status from technician side
5. Show status update reflected back in admin dashboard
6. Request payment from technician side
7. Show payment in admin's Payments section

## Troubleshooting

### "Cannot find module @supabase/ssr"
This means dependencies weren't installed. Run:
\`\`\`bash
npm install
\`\`\`

### "Supabase connection error"
Check your environment variables:
1. Verify \`NEXT_PUBLIC_SUPABASE_URL\` is correct (no trailing slash)
2. Verify \`NEXT_PUBLIC_SUPABASE_ANON_KEY\` is pasted completely
3. Check the credentials are in \`.env.local\` (not \`.env\`)

### "Error: relation \"public.organizations\" does not exist"
The schema wasn't loaded. Go back to Step 2.3 and run the SQL script again.

### Login doesn't work
- Clear browser cookies: DevTools > Application > Cookies > Delete all
- Try in an incognito window
- Refresh the page

### "Phone not found" during technician login
Run the seed script again:
\`\`\`bash
npx tsx scripts/seed.ts
\`\`\`

## Deployment to Vercel (Optional)

To share the POC with stakeholders online:

1. Push code to GitHub:
\`\`\`bash
git add .
git commit -m "POC ready for deployment"
git push origin main
\`\`\`

2. Go to [vercel.com](https://vercel.com) and connect your GitHub repo
3. Add environment variables (from \`.env.local\`) to Vercel project settings
4. Deploy

Your POC will be live at a Vercel URL.

## What's Included in This POC

- Full admin dashboard for job management
- Technician mobile-first app with offline support
- Real-time job status synchronization
- Payment tracking and request system
- Technician availability and performance metrics
- Complete API with Supabase backend
- Sample data with realistic business scenarios

## Next Steps After POC

Based on stakeholder feedback, the following can be built:
- [ ] WhatsApp integration for job notifications
- [ ] Razorpay UPI payment integration
- [ ] Photo upload and storage
- [ ] Advanced analytics and reporting
- [ ] Customer mobile app
- [ ] Mobile native app (React Native/Expo)
- [ ] Real-time notifications (FCM/Expo)
- [ ] Advanced scheduling and route optimization

## Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Review [Supabase docs](https://supabase.com/docs)
3. Check [Next.js docs](https://nextjs.org/docs)

---

**GarageOS MVP** | Production-Ready POC | Ready for Stakeholder Demonstration
