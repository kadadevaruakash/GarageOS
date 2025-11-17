# How to See Phase 2.2 Mobile App

## 🎯 Quick Answer

The mobile app runs on a **different port** than the web app:
- **Web Portal**: http://localhost:3000
- **Mobile App (Web)**: http://localhost:8081

## 🚀 Run These Commands

### Step 1: Install Dependencies (First Time Only)
```bash
cd mobile
npm install
```

### Step 2: Start Mobile App in Web Browser
```bash
npm run web
```

This will:
- Start Expo web server
- Open browser automatically at **http://localhost:8081**
- Show the mobile app interface

## 📋 Complete Setup

1. **Terminal 1** - Start Backend (if not running):
   ```bash
   npm run dev
   ```
   Backend runs on: http://localhost:3000

2. **Terminal 2** - Start Mobile App:
   ```bash
   cd mobile
   npm install
   npm run web
   ```
   Mobile app runs on: http://localhost:8081

## 🔗 Access Links

- **Customer Web Portal**: http://localhost:3000/customer/auth/login
- **Admin Dashboard**: http://localhost:3000/auth/admin/login
- **Technician App**: http://localhost:3000/auth/tech/login
- **Mobile App (Web)**: http://localhost:8081 ← **This is Phase 2.2!**

## ⚠️ Important Notes

1. **Backend must be running** - Mobile app connects to `http://localhost:3000/api`

2. **First time setup** - Run `npm install` in the `mobile` folder first

3. **If port 8081 is busy** - Expo will use the next available port (check terminal output)

4. **Browser limitations** - Camera and location features won't work in browser, but all other features work!

## 🐛 Troubleshooting

**If `npm install` fails:**
```bash
cd mobile
npm install --legacy-peer-deps
```

**If you see "expo not found":**
```bash
npm install -g expo-cli
# or
npx expo start --web
```

**If nothing opens:**
- Check terminal for the actual URL
- Manually open: http://localhost:8081

## ✅ What You'll See

When you open http://localhost:8081, you'll see:
- Mobile app login screen
- All 6 tabs: Dashboard, Book Service, My Jobs, History, Payments, Profile
- Native mobile UI design

