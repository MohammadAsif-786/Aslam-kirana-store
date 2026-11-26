# अस्लम किराना स्टोर (Aslam Kirana Store)

Minimal, mobile-friendly Kirana storefront with Customer / Wholesaler entry flow, fuzzy search, WhatsApp ordering, hidden PIN-protected Admin Panel, Gudam stock tracking, Self Parcha (PNG + WhatsApp), and Supabase cloud sync.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (`index.html`, `styles.css`, `app.js`)
- **Database**: Supabase (PostgreSQL + REST API + RLS via `supabase-schema.sql`)
- **Hosting & Env API**: Vercel (`vercel.json`, `api/config.js`)
- **Offline Fallback**: `localStorage` automatically works even before Supabase keys are added.

## Quick Deploy Guide (Supabase + GitHub + Vercel)

### 1. Supabase Setup
1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New Query**, paste the contents of `supabase-schema.sql`, and click **Run**.
3. Go to **Project Settings → API** and copy:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **anon public key**

### 2. GitHub Publish
```bash
git init
git add .
git commit -m "Initial Aslam Kirana Store with Supabase & Vercel"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aslam-kirana-store.git
git push -u origin main
```

### 3. Vercel Deploy
1. Import the GitHub repository in [vercel.com](https://vercel.com).
2. Under **Environment Variables**, add:
   - `SUPABASE_URL` = your Supabase Project URL
   - `SUPABASE_ANON_KEY` = your Supabase anon public key
   *(Alternatively, paste both directly into `supabase-config.js`.)*
3. Click **Deploy**.

### 4. Admin Access
- Open `https://your-site.vercel.app/#admin` (or press `Ctrl+Shift+A`, or tap the store logo/title 5 times).
- Default PIN: `1234` (changeable inside Admin → Dukaan ki Jaankari → Admin PIN).
