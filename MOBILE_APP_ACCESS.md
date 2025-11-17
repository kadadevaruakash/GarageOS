# How to Access Phase 2.2 Mobile App

## ⚠️ Important Note

**Phase 2.2 is a React Native mobile app**, not a web app. It doesn't run on `localhost:3000` like the web portal.

## 🚀 Quick Access Options

### Option 1: Run in Web Browser (Easiest - For Quick Testing)

```bash
cd mobile
npm install
npm run web
```

This will:
- Start the Expo web server
- Open the app in your browser at **http://localhost:8081** (or similar)
- ⚠️ Note: Some features (camera, location) won't work in browser

### Option 2: Run on Your Phone (Best Experience)

1. **Install Expo Go** app on your phone:
   - iOS: App Store → "Expo Go"
   - Android: Play Store → "Expo Go"

2. **Start the development server:**
   ```bash
   cd mobile
   npm install
   npm start
   ```

3. **Scan the QR code** shown in terminal with Expo Go app

4. **Important**: Update API URL for your phone:
   - Find your computer's IP: `ipconfig` (Windows)
   - Create `mobile/.env` file:
     ```
     EXPO_PUBLIC_API_URL=http://YOUR_IP:3000/api
     ```
   - Example: `EXPO_PUBLIC_API_URL=http://192.168.1.100:3000/api`

### Option 3: Run on Emulator

**iOS Simulator (Mac only):**
```bash
cd mobile
npm install
npm run ios
```

**Android Emulator:**
```bash
cd mobile
npm install
npm run android
```

## 📋 Step-by-Step: Run in Browser (Fastest)

1. **Open terminal in project root**

2. **Navigate to mobile folder:**
   ```bash
   cd mobile
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```
   (If this fails, try: `npm install --legacy-peer-deps`)

4. **Make sure backend is running:**
   ```bash
   # In another terminal, go back to root:
   cd ..
   npm run dev
   ```

5. **Start mobile app in web mode:**
   ```bash
   # Back in mobile folder:
   npm run web
   ```

6. **Open browser:**
   - Should auto-open, or go to: **http://localhost:8081**

## 🔗 Links Summary

- **Web Portal (Phase 2.1)**: http://localhost:3000
- **Mobile App Web (Phase 2.2)**: http://localhost:8081 (after `npm run web`)
- **Mobile App on Phone**: Scan QR code from `npm start`

## ⚡ Quick Test Command

```bash
# Terminal 1: Start backend
npm run dev

# Terminal 2: Start mobile app in browser
cd mobile
npm install
npm run web
```

Then open: **http://localhost:8081**

## 🐛 Troubleshooting

**If `npm install` fails:**
```bash
cd mobile
npm install --legacy-peer-deps
```

**If "expo not found":**
```bash
npm install -g expo-cli
# or use npx:
npx expo start --web
```

**If port 8081 is busy:**
- Expo will automatically use next available port
- Check terminal output for actual URL

**If API calls fail:**
- Make sure backend is running on `localhost:3000`
- Check `mobile/lib/api.ts` - API_BASE_URL should be `http://localhost:3000/api`

## 📱 What You'll See

When you run `npm run web` in the mobile folder, you'll see:
- Login screen (phone number login)
- Dashboard with stats
- Book Service
- My Jobs
- Service History
- Payments
- Profile

All screens are functional, but camera/location features won't work in browser.

