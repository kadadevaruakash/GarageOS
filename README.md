# GarageOS - Vertical SaaS Platform for Garage Ecosystem

**GarageOS** is a comprehensive vertical SaaS platform that serves as a one-stop solution for garage owners, connecting all stakeholders in the automotive service ecosystem. This platform integrates garage operations, customers, insurance providers, car manufacturers (OEMs), spare parts suppliers, and more into a unified system.

## Vision

GarageOS aims to be the **complete operating system for garages**, eliminating the need for multiple disconnected tools and providing seamless integration with:

- **Garage Owners** - Complete business management dashboard
- **Customers** - Self-service portal and mobile app
- **Insurance Providers** - Automated claim processing
- **Car Manufacturers (OEMs)** - Warranty management and parts ordering
- **Spare Parts Providers** - Automated procurement and inventory management
- **Technicians** - Mobile-first job management
- **Payment Gateways** - Unified payment processing

## Current Status (MVP)

The current MVP provides the foundation with:
- Admin dashboard for garage owners
- Technician mobile app (PWA)
- Basic job management and tracking
- Customer management
- Payment integration (scaffolded)
- AMC (Annual Maintenance Contracts)
- WhatsApp integration (scaffolded)

Built with Next.js 16 and Supabase, GarageOS provides a production-ready foundation that can be extended into a full vertical SaaS platform.

## Current Features (MVP)

- **Admin Dashboard**: Create jobs, assign technicians, track payments
- **Technician PWA**: Receive jobs, upload photos, request payments
- **WhatsApp Integration**: Send job updates and estimates (scaffolded)
- **Razorpay UPI**: Create payment links (scaffolded)
- **Offline Support**: Queue actions offline, sync when online
- **Real-time Updates**: Live job status tracking

## Planned Features (Roadmap)

### Phase 2: Customer Portal (Q1)
- Customer registration and service booking
- Real-time job tracking
- Digital invoices and payment
- Service history and vehicle records
- Customer mobile app

### Phase 3: Insurance Integration (Q2)
- Insurance provider onboarding
- Policy verification API
- Automated claim submission
- Claim status tracking
- Direct payment processing

### Phase 4: OEM Integration (Q2-Q3)
- Car manufacturer partnerships
- Warranty verification and claims
- Genuine parts ordering
- Service history synchronization
- Technical bulletins access

### Phase 5: Parts Procurement (Q3)
- Parts provider integrations
- Real-time inventory checking
- Automated ordering system
- Price comparison
- Delivery tracking

### Phase 6: Advanced Features (Q4)
- Analytics and business intelligence
- AI-powered recommendations
- Multi-location support
- Predictive maintenance

📖 **See [ROADMAP.md](./ROADMAP.md) for detailed implementation plan**

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, TailwindCSS
- **Mobile**: React Native / Expo (planned)
- **Backend**: Supabase (Postgres, Auth, Storage)
- **Integrations**: 
  - WhatsApp Cloud API (scaffolded)
  - Razorpay (scaffolded)
  - Insurance Provider APIs (planned)
  - OEM APIs (planned)
  - Parts Provider APIs (planned)

## Architecture

For detailed architecture documentation, see [ARCHITECTURE.md](./ARCHITECTURE.md)

**Key Components**:
- Multi-tenant architecture with org-level isolation
- Integration hub for third-party APIs
- Real-time synchronization
- Offline-first support
- Comprehensive API structure

## Quick Start

### 1. Clone & Install

\`\`\`bash
git clone <repo>
cd garageos-mvp
npm install
\`\`\`

### 2. Setup Supabase

📖 **For detailed Supabase setup instructions, see [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)**

**Quick Setup:**
1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Get your credentials from Settings > API:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Run migrations:
   - Option A: Use Supabase Dashboard SQL Editor → run `supabase/migrations/001_initial_schema.sql`
   - Option B: Use Supabase CLI → `supabase db push`
4. Setup storage buckets: Run `supabase/setup-storage.sql` in SQL Editor

### 3. Environment Variables

\`\`\`bash
cp .env.example .env.local
# Fill in your Supabase credentials
\`\`\`

**Required Variables:**
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public anon key
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (for admin operations)
- `JWT_SECRET` - Random secret for JWT tokens

### 4. Seed Database

\`\`\`bash
npx tsx scripts/seed.ts
\`\`\`

This creates:
- 2 organizations
- 2 admin users
- 3 technicians
- 5 customers
- 6 sample jobs

### 5. Run Locally

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

## Test Flow

### Admin Side
1. Go to [http://localhost:3000/auth/admin/login](http://localhost:3000/auth/admin/login)
2. Email: `admin@garage1.com` (password: any)
3. View dashboard with job counts
4. Click "Create Job" to add a new job
5. Assign a technician

### Technician Side
1. Go to [http://localhost:3000/auth/tech/login](http://localhost:3000/auth/tech/login)
2. Phone: `9876543220` (Rajesh Kumar)
3. View today's jobs
4. Click a job to view details
5. Change status: On Route → Start → Complete
6. Upload photos and request payment

## Deployment to Vercel

### 1. Connect to GitHub
\`\`\`bash
git push origin main
\`\`\`

### 2. Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables from `.env.example`
4. Deploy

### 3. Setup Custom Domain (optional)
In Vercel project settings, add your domain.

## API Routes

- `POST /api/auth/login` — Admin/Technician login
- `POST /api/jobs` — Create job
- `GET /api/jobs` — List jobs
- `GET /api/jobs/:id` — Get job detail
- `POST /api/jobs/:id/assign` — Assign technician
- `PATCH /api/jobs/:id/status` — Update job status
- `POST /api/jobs/:id/photos` — Upload photos
- `POST /api/jobs/:id/create-payment` — Create payment link (Razorpay)
- `POST /api/webhooks/razorpay` — Payment webhook
- `POST /api/webhooks/whatsapp` — WhatsApp webhook
- `POST /api/sync` — Sync offline queue
- `GET /api/health` — Health check

## Database Schema

### Current Schema (MVP)
The base schema includes:
- Organizations, Users, Technicians
- Customers, Jobs, Payments
- AMC Contracts
- WhatsApp Messages

See `sql/schema.sql` for the current schema.

### Extended Schema (Planned)
The extended schema for vertical SaaS includes:
- Vehicle management
- Insurance providers, policies, and claims
- OEM providers, warranties, and warranty claims
- Parts providers, catalog, inventory, and orders
- Customer portal users and service bookings
- Reviews and ratings
- Notifications system
- Integration management

See `sql/schema-extended.sql` for the complete extended schema.

## Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Complete system architecture, stakeholder roles, workflows, and technical design
- **[ROADMAP.md](./ROADMAP.md)** - Detailed implementation roadmap with phases, timelines, and priorities
- **[SETUP.md](./SETUP.md)** - Setup guide for POC and development
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Comprehensive Supabase setup and configuration guide
- **[VISION.md](./VISION.md)** - Business vision and value proposition

## Integrations (TODO)

### Current (Scaffolded)
- **WhatsApp**: File `lib/whatsapp.ts`
  - [ ] Wire Meta Cloud API with `META_WHATSAPP_TOKEN`
  - [ ] Setup approved templates
  - [ ] Handle incoming messages

- **Razorpay**: File `lib/payments.ts`
  - [ ] Wire Razorpay API with credentials
  - [ ] Implement webhook signature verification
  - [ ] Add webhook reconciliation

### Planned Integrations
- **Insurance Providers**: Policy verification, claim submission, settlement
- **OEM Manufacturers**: Warranty verification, parts catalog, service history sync
- **Parts Providers**: Inventory checking, automated ordering, delivery tracking
- **Payment Gateways**: Google Pay, PhonePe, Paytm, Stripe
- **Communication**: SMS (Twilio, MSG91), Email (Postmark, SendGrid)

## Directory Structure

\`\`\`
app/
├── auth/                    # Login pages
│   ├── admin/login/
│   └── tech/login/
├── admin/                   # Admin dashboard
│   ├── dashboard/
│   ├── jobs/
│   ├── technicians/
│   └── payments/
├── tech/                    # Technician PWA
│   ├── jobs/
│   ├── amc/
│   ├── earnings/
│   └── profile/
├── api/                     # API routes
│   ├── auth/
│   ├── jobs/
│   ├── payments/
│   ├── webhooks/
│   └── sync/
└── page.tsx                # Landing redirect

lib/
├── db.ts                   # Supabase client
├── whatsapp.ts             # WhatsApp integration
├── payments.ts             # Razorpay integration
└── utils.ts                # Utilities

sql/
└── schema.sql             # Database schema

scripts/
└── seed.ts                # Seed database with sample data
\`\`\`

## Running Tests

\`\`\`bash
npm run test
\`\`\`

Tests verify:
- Job status transitions
- Payment creation
- Offline sync logic

## Troubleshooting

### Supabase connection error
- Check `NEXT_PUBLIC_SUPABASE_URL` is correct
- Verify `NEXT_PUBLIC_SUPABASE_ANON_KEY` is set
- Run `npm run dev` again

### Seed script fails
- Ensure `SUPABASE_SERVICE_ROLE_KEY` is set
- Make sure schema is loaded in Supabase
- Run `npx tsx scripts/seed.ts` again

### Auth fails
- Check credentials in `.env.local`
- Clear browser cookies and try again

## Support

For issues, check the [docs](https://supabase.com/docs) or create an issue in GitHub.

## License

MIT
