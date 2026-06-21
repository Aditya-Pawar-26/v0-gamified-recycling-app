# 🚀 EcoQuest - Quick Setup Checklist (For Tomorrow's Demo)

## Phase 1: Supabase Setup (15 minutes)

- [ ] **Create new Supabase project** at https://supabase.com
  - Project name: `supabase-gamified-recycling`
  - Save database password
  
- [ ] **Run Schema Scripts** in Supabase SQL Editor
  - [ ] Run `scripts/01-create-tables.sql`
  - [ ] Run `scripts/02-recycling-locations.sql`
  - [ ] Run `scripts/03-seed-demo-data.sql`

- [ ] **Get Credentials**
  - [ ] Copy Project URL → `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] Copy anon key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Phase 2: Update v0 Project (5 minutes)

- [ ] **Update Environment Variables** in v0 Settings → Vars
  - [ ] `NEXT_PUBLIC_SUPABASE_URL` = `https://...`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `eyJ...`

- [ ] **Deploy** by clicking "Publish" in v0

## Phase 3: Create Demo Accounts (10 minutes)

The seed script creates profiles, but you need real auth users. Choose ONE method:

### Method A: Auto-Create via Sign Up (Easiest)
1. Click **"Sign Up"** in your app
2. Register with email: `aditya@ecoquest.com`, password: `password123`
3. Complete onboarding
4. App automatically creates the profile matching this email
5. Repeat for other accounts if needed

### Method B: Manual UUID Matching (If using old UUIDs)
1. Go to Supabase > Authentication > Users
2. Copy the UUID of the auth user you created
3. Run this SQL in Supabase SQL Editor:
   ```sql
   UPDATE profiles SET id = '<copied_uuid>' 
   WHERE email = 'aditya@ecoquest.com';
   ```

## Phase 4: Test & Demo (5 minutes)

- [ ] **Log in** with `aditya@ecoquest.com` / `password123`
- [ ] **Dashboard**: See XP (2450), Level 5, waste saved (125.5 kg)
- [ ] **Leaderboard**: See all demo users ranked
- [ ] **Rewards**: See redeemable rewards
- [ ] **Admin**: Check submissions if you're admin
- [ ] **Profile**: View earned achievements

## ✅ Ready for Demo!

Your app should now:
- ✓ Load without errors
- ✓ Show demo user data
- ✓ Display leaderboard rankings
- ✓ Show available rewards
- ✓ Allow recycling submissions
- ✓ Display admin dashboard

---

## 🆘 Troubleshooting

**"Connection Error"?**
- Check env vars are set correctly in Settings → Vars
- Deploy after updating vars
- Clear browser cache

**"Authentication Error"?**
- Clear localStorage: F12 → Application → Local Storage → Clear
- Log out and try signing up again

**"Missing Data"?**
- Verify all 3 SQL scripts ran successfully
- Check SQL Editor for any errors (red text)

**"Still having issues for tomorrow?"**
- The demo data UUIDs might not match. Go with Method A (Sign Up) to create new accounts
- This ensures the auth users and profiles are properly linked

Good luck with your demo! 🌱
