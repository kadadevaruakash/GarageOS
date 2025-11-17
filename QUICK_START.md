# Quick Start Guide - Get GarageOS Running

## Step 1: Install Dependencies (if not done)

```bash
npm install
```

## Step 2: Start the Development Server

```bash
npm run dev
```

The server will start on **http://localhost:3000**

## Step 3: Access the Application

Once the server is running, open your browser and go to:

- **Landing Page**: http://localhost:3000
- **Admin Login**: http://localhost:3000/auth/admin/login
- **Technician Login**: http://localhost:3000/auth/tech/login

## Note About Supabase

**The app will work WITHOUT Supabase configured!**

- The app uses mock data by default
- You can see the UI and test all features
- Supabase is optional for now - you can configure it later using the Settings page

## If You See "Site Can't Be Reached"

1. **Check if the server is running**:
   - Look for output like: `✓ Ready in X seconds`
   - Check for: `○ Local: http://localhost:3000`

2. **Check the port**:
   - If port 3000 is busy, Next.js will use 3001, 3002, etc.
   - Check the terminal output for the actual port

3. **Try these commands**:
   ```bash
   # Stop any running processes
   # Then restart
   npm run dev
   ```

4. **Check for errors**:
   - Look for error messages in the terminal
   - Common issues:
     - Missing dependencies: Run `npm install`
     - Port conflict: Kill process on port 3000
     - Node version: Need Node.js 18+

## Troubleshooting

### Port Already in Use
```bash
# Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process

# Then restart
npm run dev
```

### Missing Dependencies
```bash
npm install
```

### Node Version Issues
Make sure you have Node.js 18 or higher:
```bash
node --version
```

## What You'll See

Once running, you can:
1. ✅ View the beautiful landing page
2. ✅ Test the admin dashboard (mock data)
3. ✅ Test the technician app
4. ✅ Configure Supabase later via Settings page

The app is designed to work with or without Supabase!

