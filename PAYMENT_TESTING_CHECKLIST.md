# Payment Integration Testing Checklist

Use this checklist to thoroughly test the payment integration after deployment.

---

## 🔐 Pre-Testing Setup

- [ ] Razorpay test keys configured
- [ ] Webhook URL configured in Razorpay dashboard
- [ ] Webhook secret matches in environment variables
- [ ] Database migration run (002_add_payment_tracking_columns.sql)
- [ ] Test customer account created
- [ ] Test job created and marked as "completed"

---

## 💳 Test 1: Payment Creation

### Test Case: Create Payment Intent

**Steps:**
1. Login as customer
2. Navigate to a completed job
3. Click "Pay Now" button

**Expected Results:**
- [ ] Payment dialog opens
- [ ] Amount displays correctly
- [ ] Payment method selector shows all options (UPI, Card, Wallet, Net Banking)
- [ ] Can select different payment methods
- [ ] "Pay" button is enabled

**If Failed:**
- Check browser console for errors
- Verify `/api/payments/create` endpoint works
- Check Razorpay keys are configured

---

## 💳 Test 2: Razorpay Checkout

### Test Case: Open Razorpay Checkout

**Steps:**
1. Select payment method (e.g., Card)
2. Click "Pay ₹X" button
3. Wait for Razorpay checkout to open

**Expected Results:**
- [ ] Loading state shows ("Processing...")
- [ ] Razorpay checkout modal opens
- [ ] Order details are correct
- [ ] Amount matches job estimate
- [ ] Customer details pre-filled (if available)

**If Failed:**
- Check Razorpay SDK loaded correctly
- Verify `NEXT_PUBLIC_RAZORPAY_KEY_ID` is set
- Check network tab for API errors

---

## 💳 Test 3: Successful Payment (Card)

### Test Case: Complete Payment with Test Card

**Steps:**
1. In Razorpay checkout, select "Card"
2. Enter test card: `4111 1111 1111 1111`
3. Enter any CVV and future expiry
4. Complete payment

**Expected Results:**
- [ ] Payment succeeds
- [ ] Success message shows
- [ ] Payment dialog closes
- [ ] Job payment_status changes to "paid"
- [ ] Payment appears in payment history
- [ ] Transaction ID is displayed

**Verify in Database:**
- [ ] Payment record created in `payments` table
- [ ] `status` = "completed"
- [ ] `razorpay_payment_id` is set
- [ ] `razorpay_order_id` is set
- [ ] `job_id` matches

**If Failed:**
- Check webhook received
- Verify payment service updated status
- Check database for payment record

---

## 💳 Test 4: Successful Payment (UPI)

### Test Case: Complete Payment with UPI

**Steps:**
1. Select "UPI" payment method
2. Enter test UPI: `success@razorpay`
3. Complete payment

**Expected Results:**
- [ ] Payment succeeds
- [ ] All success validations from Test 3 pass

---

## 💳 Test 5: Payment Cancellation

### Test Case: Cancel Payment

**Steps:**
1. Open payment dialog
2. Click "Cancel" button

**Expected Results:**
- [ ] Dialog closes
- [ ] No payment created
- [ ] Job status unchanged

**Steps (Alternative):**
1. Open Razorpay checkout
2. Close modal without paying

**Expected Results:**
- [ ] Modal closes
- [ ] Payment status remains "pending" or "idle"
- [ ] Can retry payment

---

## 💳 Test 6: Payment Failure

### Test Case: Failed Payment

**Steps:**
1. Open payment dialog
2. Select payment method
3. In Razorpay, use failure UPI: `failure@razorpay`
4. Attempt payment

**Expected Results:**
- [ ] Payment fails
- [ ] Error message displays
- [ ] Can retry payment
- [ ] Payment record shows status "failed"

**Verify in Database:**
- [ ] Payment record exists
- [ ] `status` = "failed"
- [ ] Error details in metadata

---

## 💳 Test 7: Webhook Processing

### Test Case: Webhook Receives Payment Event

**Steps:**
1. Complete a successful payment
2. Check webhook logs

**Expected Results:**
- [ ] Webhook receives `payment.captured` event
- [ ] Payment status updated via webhook
- [ ] Job payment_status updated
- [ ] No errors in webhook processing

**Verify:**
- [ ] Check Vercel logs for webhook requests
- [ ] Verify webhook signature validation
- [ ] Check database updated correctly

**If Failed:**
- Verify webhook URL in Razorpay dashboard
- Check `RAZORPAY_WEBHOOK_SECRET` matches
- Verify webhook events are enabled

---

## 💳 Test 8: Payment Status Polling

### Test Case: Real-time Status Updates

**Steps:**
1. Complete a payment
2. Observe payment status component

**Expected Results:**
- [ ] Status updates automatically
- [ ] Shows "Processing" → "Completed"
- [ ] Refresh button works
- [ ] Stops polling when completed

---

## 💳 Test 9: Payment History

### Test Case: View Payment History

**Steps:**
1. Navigate to Payments page
2. View payment list

**Expected Results:**
- [ ] All payments displayed
- [ ] Correct status badges
- [ ] Amounts correct
- [ ] Dates correct
- [ ] "Pay Now" button for pending payments
- [ ] Can filter by status

---

## 💳 Test 10: Payment Verification

### Test Case: Verify Payment Signature

**Steps:**
1. Complete a payment
2. Check payment verification endpoint

**Expected Results:**
- [ ] Payment signature verified
- [ ] Verification endpoint returns success
- [ ] No signature mismatch errors

**Verify:**
- [ ] Check `/api/payments/verify` endpoint
- [ ] Verify signature validation logic

---

## 💳 Test 11: Multiple Payments

### Test Case: Multiple Payments for Same Job

**Steps:**
1. Create payment for a job
2. Try to create another payment for same job

**Expected Results:**
- [ ] Prevents duplicate payments
- [ ] Shows error if payment already exists
- [ ] Only one payment per job

---

## 💳 Test 12: Payment Amount Validation

### Test Case: Invalid Amount

**Steps:**
1. Try to create payment with amount = 0
2. Try to create payment with negative amount
3. Try to create payment with very large amount

**Expected Results:**
- [ ] Validation errors shown
- [ ] Payment not created
- [ ] Clear error messages

---

## 💳 Test 13: Network Error Handling

### Test Case: Payment with Network Issues

**Steps:**
1. Disable network
2. Try to create payment
3. Re-enable network

**Expected Results:**
- [ ] Error message shown
- [ ] Can retry after network restored
- [ ] No data corruption

---

## 💳 Test 14: Mobile Responsiveness

### Test Case: Payment on Mobile Device

**Steps:**
1. Open app on mobile
2. Complete payment flow

**Expected Results:**
- [ ] Payment dialog responsive
- [ ] Razorpay checkout works on mobile
- [ ] Touch interactions work
- [ ] UI not broken

---

## 💳 Test 15: Error Recovery

### Test Case: Recover from Errors

**Steps:**
1. Trigger various errors
2. Try to recover

**Expected Results:**
- [ ] Error messages are clear
- [ ] Can retry after error
- [ ] No state corruption
- [ ] Can cancel and start over

---

## 📊 Test Results Summary

After completing all tests:

**Passed:** ___ / 15
**Failed:** ___ / 15
**Blocked:** ___ / 15

### Critical Issues (Must Fix):
1. 
2. 
3. 

### Minor Issues (Can Fix Later):
1. 
2. 
3. 

---

## 🐛 Debugging Tips

### Check Browser Console
- Open DevTools → Console
- Look for JavaScript errors
- Check network requests

### Check Server Logs
- Vercel: Project → Deployments → Logs
- Look for payment-related errors

### Check Razorpay Dashboard
- Payments → Transactions
- Verify payments are created
- Check webhook events

### Check Database
- Supabase → Table Editor → payments
- Verify payment records
- Check status fields

### Test API Endpoints Directly
```bash
# Test payment creation
curl -X POST https://your-domain.com/api/payments/create \
  -H "Content-Type: application/json" \
  -d '{"job_id":"test","amount":1000}'

# Test payment status
curl https://your-domain.com/api/payments/{payment_id}/status
```

---

## ✅ Sign-off

**Tested By:** ________________
**Date:** ________________
**Environment:** [ ] Test [ ] Production
**Status:** [ ] Pass [ ] Fail [ ] Needs Fix

**Notes:**
_________________________________________________
_________________________________________________
_________________________________________________

