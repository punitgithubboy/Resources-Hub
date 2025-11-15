# Deployment Guide

## Vercel Deployment

### Current URL
- Production: https://resources-hub-xi.vercel.app/

### Making the URL Professional

#### Option 1: Rename Project in Vercel
1. Go to Vercel Dashboard → Your Project → Settings → General
2. Change Project Name from `Resources-Hub` to `resources-hub`
3. This will give you: `https://resources-hub.vercel.app/`

#### Option 2: Add Custom Domain (Recommended)
1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain (e.g., `resources.findmyorbit.com`)
3. Follow DNS configuration instructions
4. This gives you a professional branded URL

### Environment Variables
Make sure these are set in Vercel Dashboard → Settings → Environment Variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Important Routes
- Home: `/`
- AI Prompts: `/ai-prompts`
- Essay Brainstorm: `/essay-brainstorm`
- Scholarship Hunter: `/scholarship-hunter`
- Cold Emails: `/cold-emails`
- Resume Template: `/resume-template`
- 50 Intern List: `/intern-list`
- Admin Dashboard: `/admin`

