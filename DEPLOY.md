# 🚀 The Football Lens — Deployment Guide
**thefootballlens.com · Static website, zero cost, live in ~15 minutes**

---

## WHAT YOU NEED BEFORE STARTING

- [ ] A GitHub account (free) — github.com
- [ ] A Vercel account (free) — vercel.com  
- [ ] A Cloudflare account (free) — cloudflare.com
- [ ] The project files (this ZIP)
- [ ] ~$10/year for the domain (only cost)

---

## STEP 1 — REGISTER YOUR DOMAIN

**Go to:** https://www.cloudflare.com/products/registrar

1. Sign in or create free account
2. Click **Register a Domain**
3. Search: `thefootballlens.com`
4. Add to cart → Checkout (~$9.77/year, no markup)
5. Complete purchase

> ✅ Cloudflare auto-manages your DNS — no extra setup needed

---

## STEP 2 — CREATE GITHUB REPO

1. Go to **github.com → New repository**
2. Name it: `thefootballlens`
3. Set to **Public** (required for Vercel free tier)
4. Do NOT add README or .gitignore (we have our own)
5. Click **Create repository**

You'll see a page with commands. Keep it open.

---

## STEP 3 — PUSH CODE TO GITHUB

Open your terminal, navigate to the project folder, then run:

```bash
# 1. Initialize git
git init

# 2. Add all files
git add .

# 3. First commit
git commit -m "Initial commit — The Football Lens v1"

# 4. Connect to your GitHub repo (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/thefootballlens.git

# 5. Push
git branch -M main
git push -u origin main
```

> ✅ Refresh your GitHub repo page — you should see all your files

---

## STEP 4 — DEPLOY ON VERCEL

1. Go to **vercel.com → Add New → Project**
2. Click **Import Git Repository**
3. Select `thefootballlens` from your GitHub repos
4. Vercel auto-detects Next.js — leave all settings as default
5. Click **Deploy**

Vercel will build and deploy in ~60 seconds.

> ✅ You now have a live site at: `thefootballlens.vercel.app`

---

## STEP 5 — ADD ENVIRONMENT VARIABLES ON VERCEL

1. In Vercel → your project → **Settings → Environment Variables**
2. Add these one by one:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SITE_URL` | `https://thefootballlens.com` |
| `API_SECRET` | Any long random string (e.g. `tfl_sk_abc123xyz789...`) |

> Leave the Supabase/AI/X variables empty for now — add them later when connecting the dashboard

3. After adding variables → **Deployments → Redeploy** (click the 3 dots on latest deployment)

---

## STEP 6 — CONNECT YOUR DOMAIN

### In Vercel:
1. Project → **Settings → Domains**
2. Type: `thefootballlens.com` → **Add**
3. Also add: `www.thefootballlens.com` → **Add**
4. Vercel shows you two DNS records — copy them

### In Cloudflare:
1. Go to your domain → **DNS → Records**
2. Delete any existing A or CNAME records for `@` and `www`
3. Add the records Vercel gave you:
   - Type: `CNAME`, Name: `@`, Target: `cname.vercel-dns.com`
   - Type: `CNAME`, Name: `www`, Target: `cname.vercel-dns.com`
4. Set both to **DNS only** (grey cloud, NOT orange)

> ✅ Wait 2–5 minutes → your site is live at **thefootballlens.com**

---

## STEP 7 — VERIFY EVERYTHING WORKS

Open your browser and check:

- [ ] `thefootballlens.com` loads the website
- [ ] `www.thefootballlens.com` redirects to main domain
- [ ] HTTPS padlock shows (Vercel auto-adds SSL, free)
- [ ] Arabic/English toggle works
- [ ] Theme switcher works
- [ ] Live score animations pulse
- [ ] All nav pages work (Live, Transfers, Leagues, Trending)
- [ ] 𝕏 share buttons open Twitter with correct text

---

## HOW TO UPDATE THE SITE LATER

Every time you push to GitHub, Vercel auto-deploys:

```bash
# Make your changes, then:
git add .
git commit -m "describe what you changed"
git push
```

> Vercel deploys automatically in ~30 seconds. Zero manual steps.

---

## CONNECTING YOUR DASHBOARD (LATER)

When you're ready to connect your dashboard as the data source:

1. **Add Supabase** → create free project at supabase.com → add env vars
2. **Add API routes** → your dashboard calls `POST /api/news`, `POST /api/match` etc.
3. **Wire up AI** → add `ANTHROPIC_API_KEY` → dashboard sends raw data, website returns article + X post
4. **Add X auto-posting** → add X API keys → articles auto-post to @ThefootballLens

All env vars are already in `.env.example` — just fill them in when ready.

---

## COMPLETE FILE STRUCTURE

```
thefootballlens/
├── app/
│   ├── layout.tsx        ← HTML shell, fonts, SEO metadata
│   ├── page.tsx          ← Homepage (renders FootballLensApp)
│   └── globals.css       ← Animations, fonts, scrollbar
├── components/
│   └── FootballLensApp.tsx  ← The entire website UI
├── lib/
│   ├── data.ts           ← All content (swap with Supabase later)
│   ├── themes.ts         ← 4 themes (Dark/Stadium/Fire/Light)
│   └── translations.ts   ← All EN/AR text strings
├── public/               ← Static assets (favicon, og image)
├── .env.example          ← Environment variables template
├── .gitignore            ← Prevents secrets being pushed
├── next.config.js        ← Next.js config
├── package.json          ← Dependencies
└── tsconfig.json         ← TypeScript config
```

---

## TROUBLESHOOTING

**Build fails on Vercel?**
→ Check the build logs in Vercel → Deployments → click the failed deploy
→ Most common cause: TypeScript error → check components/FootballLensApp.tsx

**Domain not connecting?**
→ Make sure Cloudflare proxy is OFF (grey cloud, not orange)
→ Wait 10 minutes and retry

**Fonts not loading?**
→ Check your internet connection — Google Fonts loads on page load
→ Fonts are listed in app/layout.tsx

**Changes not showing after push?**
→ Go to Vercel → Deployments → confirm latest deployment succeeded
→ Hard refresh browser: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

## COSTS SUMMARY

| Item | Cost |
|------|------|
| Domain `thefootballlens.com` | ~$10/year |
| Vercel hosting | **Free** |
| GitHub | **Free** |
| SSL certificate | **Free** (Vercel) |
| CDN / Edge network | **Free** (Vercel) |
| Bandwidth (100GB/month) | **Free** (Vercel) |
| **TOTAL** | **~$10/year** |

---

*Built with Next.js 14 · Deployed on Vercel · The Football Lens © 2026*
