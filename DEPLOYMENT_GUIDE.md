# Deployment Guide - Making GarageOS Live

This guide will help you deploy GarageOS to production and test the payment integration.

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended for Next.js)

Vercel is the easiest and fastest way to deploy Next.js applications.

#### Step 1: Prepare Your Repository

1. **Commit all changes:**
   ```bash
   git add .
   git commit -m "Ready for deployment with payment integration"
   git push origin main
   ```

2. **Ensure your code is ready:**
   - All files are committed
   - No local-only changes
   - Build passes locally: `npm run build`

#### Step 2: Deploy to Vercel

1. **Go to [vercel.com](https://vercel.com)** and sign up/login
2. **Click "Add New Project"**
3. **Import your Git repository** (GitHub, GitLab, or Bitbucket)
4. **Configure the project:**
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

5. **Add Environment Variables** (see Step 3 below)

6. **Click "Deploy"**

7. **Wait for deployment** (2-5 minutes)

8. **Your app will be live at:** `https://your-project.vercel.app`

---

### Option 2: Other Platforms

- **Netlify**: Similar to Vercel, supports Next.js
- **Railway**: Good for full-stack apps
- **AWS/GCP/Azure**: For enterprise deployments

---

## 🔐 Step 3: Environment Variables Setup

### Required Environment Variables

Add these in your deployment platform's environment variables section:

#### Supabase (Required)
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
```

#### Razorpay (Required for Payment Integration)
```
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret_key
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

#### JWT Secret (Required)
```
JWT_SECRET=your-super-secret-key-at-least-32-characters-long
```

#### Optional
```
NEXTAUTH_URL=https://your-domain.com
```

---

## 💳 Step 4: Razorpay Setup

### 4.1 Create Razorpay Account

1. **Go to [razorpay.com](https://razorpay.com)**
2. **Sign up** for a Razorpay account
3. **Complete KYC** (required for live payments)

### 4.2 Get Test/Live Keys

1. **Go to Dashboard → Settings → API Keys**
2. **For Testing:**
   - Use **Test Mode** keys (starts with `rzp_test_`)
   - These work without KYC
   - Payments won't be real

3. **For Production:**
   - Complete KYC verification
   - Use **Live Mode** keys (starts with `rzp_live_`)
   - Real payments will be processed

### 4.3 Configure Webhook

1. **Go to Dashboard → Settings → Webhooks**
2. **Add Webhook URL:**
   ```
   https://your-domain.com/api/payments/webhook
   ```
3. **Select Events:**
   - ✅ `payment.authorized`
   - ✅ `payment.captured`
   - ✅ `payment.failed`
   - ✅ `order.paid`
   - ✅ `refund.created`
   - ✅ `refund.processed`

4. **Copy the Webhook Secret** → Add to `RAZORPAY_WEBHOOK_SECRET`

---

## 🧪 Step 5: Testing Payment Integration

### 5.1 Pre-Deployment Testing (Local)

1. **Start local server:**
   ```bash
   npm run dev
   ```

2. **Test Payment Flow:**
   - Navigate to a completed job
   - Click "Pay Now"
   - Select payment method
   - Complete payment in Razorpay test mode

3. **Test Webhook (using ngrok):**
   ```bash
   # Install ngrok: https://ngrok.com
   ngrok http 3000
   # Use the ngrok URL in Razorpay webhook settings
   ```

### 5.2 Post-Deployment Testing Checklist

#### ✅ Basic Functionality
- [ ] App loads without errors
- [ ] Customer login works
- [ ] Job creation works
- [ ] Job status updates work

#### ✅ Payment Integration
- [ ] **Payment Creation:**
  - [ ] Navigate to completed job
  - [ ] Click "Pay Now" button
  - [ ] Payment dialog opens
  - [ ] Payment method selector works
  - [ ] Amount displays correctly

- [ ] **Razorpay Checkout:**
  - [ ] Razorpay checkout opens
  - [ ] Can select payment method (UPI/Card/Wallet)
  - [ ] Payment form works
  - [ ] Test payment succeeds

- [ ] **Payment Status:**
  - [ ] Payment status updates after payment
  - [ ] Job payment_status changes to "paid"
  - [ ] Payment appears in payment history

- [ ] **Webhook Testing:**
  - [ ] Webhook receives events
  - [ ] Payment status updates via webhook
  - [ ] Failed payments are handled

#### ✅ Error Handling
- [ ] Payment cancellation works
- [ ] Payment failure shows error message
- [ ] Network errors are handled gracefully
- [ ] Invalid payment data is rejected

### 5.3 Test Payment Methods

#### Test Cards (Razorpay Test Mode)
```
Card Number: 4111 1111 1111 1111
CVV: Any 3 digits
Expiry: Any future date
Name: Any name
```

#### Test UPI IDs
```
success@razorpay
failure@razorpay
```

#### Test Wallet
- Use any test wallet credentials provided by Razorpay

---

## 🔍 Step 6: Monitoring & Debugging

### 6.1 Check Logs

**Vercel:**
- Go to your project → **Deployments** → Click on deployment → **Logs**

**Check for:**
- Payment creation errors
- Webhook processing errors
- Database connection issues

### 6.2 Monitor Payment Status

1. **Razorpay Dashboard:**
   - Go to **Payments** section
   - See all transactions
   - Check payment status

2. **Your App:**
   - Check payment history page
   - Verify payment records in database

### 6.3 Common Issues & Fixes

#### Issue: Payment not creating
**Fix:**
- Check `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are set
- Verify keys are correct (no extra spaces)
- Check Razorpay account is active

#### Issue: Webhook not receiving events
**Fix:**
- Verify webhook URL is correct
- Check `RAZORPAY_WEBHOOK_SECRET` matches Razorpay dashboard
- Ensure webhook events are enabled
- Check Vercel logs for webhook errors

#### Issue: Payment status not updating
**Fix:**
- Check webhook is configured correctly
- Verify database connection
- Check payment service logs
- Ensure job_id matches in payment record

---

## 📊 Step 7: Database Migration

### Run Migrations on Production

1. **Go to Supabase Dashboard → SQL Editor**
2. **Run migration:**
   ```sql
   -- Copy contents of supabase/migrations/002_add_payment_tracking_columns.sql
   -- Paste and run in SQL Editor
   ```

3. **Verify tables:**
   - Check `payments` table has new columns
   - Verify indexes are created

---

## 🔒 Step 8: Security Checklist

- [ ] All environment variables are set
- [ ] `SUPABASE_SERVICE_ROLE_KEY` is kept secret
- [ ] `RAZORPAY_KEY_SECRET` is kept secret
- [ ] `JWT_SECRET` is strong and unique
- [ ] Webhook secret is configured
- [ ] HTTPS is enabled (automatic on Vercel)
- [ ] CORS is configured correctly
- [ ] Rate limiting is enabled (if needed)

---

## 🎯 Step 9: Production Checklist

Before going live:

- [ ] All tests pass
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Razorpay webhook configured
- [ ] Test payments work
- [ ] Error handling works
- [ ] Logging is enabled
- [ ] Monitoring is set up
- [ ] Backup strategy in place
- [ ] Domain configured (optional)

---

## 📱 Step 10: Mobile App Testing

If you have the mobile app:

1. **Update API base URL** in mobile app
2. **Test payment flow** on mobile
3. **Verify mobile payment** works with Razorpay

---

## 🆘 Support & Troubleshooting

### Get Help

1. **Check Vercel Logs:** Project → Deployments → Logs
2. **Check Supabase Logs:** Dashboard → Logs
3. **Check Razorpay Dashboard:** Payments → Transactions
4. **Review Error Messages:** Browser console, Network tab

### Common Commands

```bash
# Build locally to check for errors
npm run build

# Run production build locally
npm run start

# Check for TypeScript errors
npx tsc --noEmit

# Lint code
npm run lint
```

---

## ✅ Success Indicators

Your deployment is successful when:

1. ✅ App loads at your domain
2. ✅ Can create jobs
3. ✅ Can complete payments
4. ✅ Payment status updates correctly
5. ✅ Webhooks are received
6. ✅ No errors in logs
7. ✅ Database operations work

---

## 🎉 Next Steps

Once deployed:

1. **Share your app URL** with stakeholders
2. **Monitor first payments** closely
3. **Collect user feedback**
4. **Iterate based on feedback**
5. **Scale as needed**

---

**Need Help?** Check the logs, review error messages, and ensure all environment variables are correctly set.

