# EcoQuest Supabase Setup Guide

## Step 1: Create a New Supabase Project

1. Go to https://supabase.com/dashboard
2. Click **"New Project"**
3. Fill in the details:
   - **Name**: `supabase-gamified-recycling` (or your choice)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
4. Click **"Create new project"** and wait for setup (2-5 minutes)

## Step 2: Run the Database Schema

1. Once the project is created, go to **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Copy and paste the contents of **`scripts/01-create-tables.sql`**
4. Click **"Run"** and wait for success
5. Create another new query and paste **`scripts/02-recycling-locations.sql`**
6. Click **"Run"** again

## Step 3: Seed Demo Data

1. Create another new query
2. Copy and paste the contents of **`scripts/03-seed-demo-data.sql`**
3. Click **"Run"** to populate demo users, recycling submissions, rewards, and events

## Step 4: Get Your Credentials

1. Go to **Settings** (left sidebar) → **API**
2. Copy these values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Save these values

## Step 5: Update v0 Environment Variables

In your v0 project:
1. Click **Settings** (top right) → **Vars**
2. Add/update these environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=<your_project_url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_anon_key>
   ```
3. Save and deploy

## Step 6: Test Authentication

1. In your app, go to **Sign Up**
2. Create a test account with email/password
3. You should be able to log in and see the dashboard with demo data

## Demo Credentials (After Seeding)

You can log in with these demo accounts:
- **Email**: `aditya@ecoquest.com` | **Password**: `password123`
- **Email**: `priya@ecoquest.com` | **Password**: `password123`
- **Email**: `admin@ecoquest.com` | **Password**: `admin123` (Admin user)

## Troubleshooting

**"Not authenticated" errors?**
- Clear browser localStorage: F12 → Application → Local Storage → Clear all
- Log out completely and log in again

**"Connection refused" errors?**
- Check that your environment variables are set correctly
- Make sure you deployed after updating variables

**"RLS policy" errors?**
- The SQL scripts should handle all RLS policies automatically
- If you still get errors, verify all SQL ran successfully in SQL Editor
