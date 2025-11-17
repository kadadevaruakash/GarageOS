# Phase 2: Pending Items

## Phase 2.1: Customer Portal (Web) - Status

### ✅ Completed Features

1. **Customer Authentication** ✅
   - Registration (`/api/customers/register`)
   - Login (`/api/customers/login`)
   - Profile management (`/api/customers/profile`)

2. **Service Booking** ✅
   - Vehicle selection/registration
   - Service type selection
   - Date/time scheduling
   - Insurance/warranty checkboxes
   - Booking creation (`/api/bookings/create`)

3. **Job Tracking** ✅
   - Real-time status updates (`/api/jobs/[id]/track`)
   - Photo uploads (`/api/jobs/[id]/photos`)
   - Status history display
   - Job details page

4. **Vehicle Management** ✅
   - Vehicle registration (`/api/vehicles/register`)
   - Vehicle list (`/api/customers/vehicles`)
   - Service history per vehicle (`/api/vehicles/[id]/history`)

5. **Service History** ✅
   - Complete service records
   - Vehicle health reports
   - Service details display

6. **AMC Management** ✅
   - View active contracts
   - Upcoming services display
   - Contract details

7. **Payment History** ✅
   - Payment list (`/api/payments/history`)
   - Payment statistics
   - Status tracking

---

## ❌ Pending Features from Phase 2.1

### 1. Payment Integration (Partial)

**Status**: API exists but UI integration incomplete

**Missing**:
- ✅ `POST /api/payments/create` - **EXISTS** but not fully integrated
- ❌ Payment method selection (UPI, cards, wallets) in UI
- ❌ Payment gateway integration in job detail page
- ❌ "Pay Now" button functionality in job details
- ❌ Payment success/failure handling

**Files to Update**:
- `app/customer/jobs/[id]/page.tsx` - Add payment functionality to "Pay Now" button
- `app/customer/payments/page.tsx` - Add payment method selection

---

### 2. Digital Invoices

**Status**: UI buttons exist but not functional

**Missing**:
- ❌ Invoice generation API endpoint
- ❌ Invoice download functionality
- ❌ Invoice PDF generation
- ❌ Invoice viewing in modal/page

**Files to Create/Update**:
- `app/api/invoices/[id]/route.ts` - Generate invoice
- `app/api/invoices/[id]/download/route.ts` - Download PDF
- `app/customer/history/page.tsx` - Make "Download" and "View Invoice" buttons functional

---

### 3. Technician Location Tracking

**Status**: API returns location but not displayed

**Missing**:
- ❌ Google Maps integration
- ❌ Real-time location display on map
- ❌ Location tracking visualization
- ❌ "View on Map" button functionality

**Files to Update**:
- `app/customer/jobs/[id]/page.tsx` - Add map component
- Need to add Google Maps API integration

---

### 4. AMC Renewal Reminders

**Status**: UI shows expiring soon but no reminder system

**Missing**:
- ❌ Email/SMS reminder system
- ❌ Push notification reminders
- ❌ Automated renewal notifications
- ❌ Renewal workflow

**Files to Create/Update**:
- `app/api/amc/reminders/route.ts` - Send reminders
- `app/customer/amc/page.tsx` - Make "Renew AMC" button functional

---

### 5. Additional Missing Features

**Schedule Service in AMC**:
- ❌ "Schedule Service" button functionality in AMC page
- ❌ Integration with booking system

**View Contract in AMC**:
- ❌ "View Contract" button functionality
- ❌ Contract document display/download

**Message/Call Technician**:
- ❌ "Message Technician" button functionality
- ❌ "Call Technician" button functionality
- ❌ WhatsApp integration for messaging

**Cancel Service**:
- ❌ "Cancel Service" button functionality
- ❌ Cancellation workflow

---

## Phase 2.2: Customer Mobile App - Status

**Status**: ❌ **NOT STARTED**

**Tech Stack**: React Native / Expo (not implemented)

**Missing Features**:
- ❌ Native mobile app
- ❌ Push notifications
- ❌ Camera integration for photos
- ❌ Location services
- ❌ Offline support
- ❌ Biometric authentication

**Key Screens** (all missing):
- ❌ Login/Registration
- ❌ Dashboard
- ❌ Book Service
- ❌ My Jobs
- ❌ Service History
- ❌ Payments
- ❌ Profile & Settings

---

## Summary

### Phase 2.1 (Customer Portal Web)
- **Completed**: ~85%
- **Pending**: 
  - Payment integration (UI)
  - Digital invoices
  - Technician location map
  - AMC renewal reminders
  - Various button functionalities

### Phase 2.2 (Customer Mobile App)
- **Completed**: 0%
- **Status**: Not started

---

## Priority Order for Completion

### High Priority (P0)
1. ✅ Payment integration UI (Pay Now button)
2. ✅ Digital invoice generation/download
3. ✅ Technician location map display

### Medium Priority (P1)
4. ✅ AMC renewal workflow
5. ✅ Schedule service from AMC
6. ✅ Message/Call technician buttons

### Low Priority (P2)
7. ✅ Cancel service functionality
8. ✅ View contract functionality
9. ✅ Customer mobile app (Phase 2.2)

---

**Last Updated**: Current Date
**Phase 2.1 Completion**: ~85%
**Phase 2.2 Completion**: 0%

