# Techtical Solution — Portfolio Website

**Stack:** Next.js 14 + Sanity.io CMS + Vercel  
**Cost:** ₹0 (completely free tier)

---

## 📁 Project Structure

```
techtical-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with header + footer
│   ├── page.tsx            # Homepage: hero, project grid, reviews
│   ├── globals.css         # All styles (Techtical brand tokens)
│   ├── not-found.tsx       # 404 page
│   └── project/
│       └── [slug]/
│           └── page.tsx    # Project detail page
├── components/
│   ├── ProjectGrid.tsx     # Client component: grid + category filter
│   └── ReviewCard.tsx      # Review/testimonial card
├── lib/
│   ├── sanity.ts           # Sanity client + image URL builder
│   └── queries.ts          # All GROQ queries + TypeScript types
├── sanity/                 # Sanity Studio (separate app)
│   ├── sanity.config.ts    # Studio configuration
│   ├── schemas/
│   │   ├── index.ts        # Schema registry
│   │   ├── project.ts      # Project content type
│   │   ├── review.ts       # Client review content type
│   │   └── siteSettings.ts # Global site settings
│   └── package.json
├── .env.local.example      # Environment variables template
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## 🚀 Setup Guide (30 minutes)

### Step 1: Create Sanity Project

1. Go to [sanity.io/manage](https://www.sanity.io/manage) and sign up / log in
2. Click **"Create new project"**
3. Name it: `Techtical Portfolio`
4. Choose dataset: `production`
5. Copy your **Project ID** (looks like: `abc123xy`)

### Step 2: Get API Credentials

1. In Sanity dashboard → **Settings** → **API**
2. Under **CORS origins**, add:
   - `http://localhost:3000` (for dev)
   - Your Vercel domain later (e.g., `https://techtical.vercel.app`)
3. Under **Tokens**, click **Add API Token**:
   - Name: `Next.js Frontend`
   - Permissions: **Viewer** (read-only is fine for the frontend)
   - Copy the token

### Step 3: Configure Environment Variables

```bash
# In the root project folder, copy the template:
cp .env.local.example .env.local

# Edit .env.local with your actual values:
NEXT_PUBLIC_SANITY_PROJECT_ID=your_actual_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_actual_token
```

```bash
# In the sanity/ folder:
cp sanity/.env.local.example sanity/.env.local

# Edit sanity/.env.local:
SANITY_STUDIO_PROJECT_ID=your_actual_project_id
SANITY_STUDIO_DATASET=production
```

Also update the `projectId` in `sanity/sanity.config.ts`.

### Step 4: Install & Run Locally

```bash
# Install Next.js frontend dependencies
npm install

# Install Sanity Studio dependencies
cd sanity && npm install && cd ..

# Terminal 1 — Run the website
npm run dev
# → Opens at http://localhost:3000

# Terminal 2 — Run the Sanity Studio
npm run sanity:dev
# → Opens at http://localhost:3333
```

### Step 5: Add Content via Sanity Studio

1. Open **http://localhost:3333**
2. Log in with your Sanity account
3. First, go to **Site Settings** and fill in your title, tagline, description
4. Go to **Projects** → **Create New**:
   - Add title, slug (click Generate), short description
   - Pick a category from the dropdown
   - Upload a thumbnail image
   - Add detail images, tech stack tags, live URL
   - Optionally add client name and review
   - Click **Publish**
5. Go to **Client Reviews** → add testimonials
6. Refresh your localhost:3000 — content appears!

### Step 6: Deploy to Vercel (Free)

```bash
# Push to GitHub first
git init
git add .
git commit -m "Initial portfolio setup"
git remote add origin https://github.com/YOUR_USERNAME/techtical-portfolio.git
git push -u origin main
```

1. Go to [vercel.com](https://vercel.com) → **Import Project**
2. Select your GitHub repo
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = production
   - `SANITY_API_TOKEN` = your token
4. Click **Deploy** — your site is live!

### Step 7: Deploy Sanity Studio

```bash
cd sanity
npx sanity deploy
# Choose a hostname: techtical
# → Studio accessible at https://techtical.sanity.studio
```

Now you can manage content from `techtical.sanity.studio` from anywhere.

---

## 🔄 Content Update Workflow

After initial setup, updating your portfolio is:

1. Open **techtical.sanity.studio**
2. Add/edit a project → hit **Publish**
3. Your live site auto-updates within 60 seconds (ISR)

No code changes needed. No redeployment required.

---

## 📝 Sanity Content Types

### Project
| Field | Type | Description |
|-------|------|-------------|
| Title | String | Project name |
| Slug | Slug | Auto-generated URL path |
| Short Description | Text | Card preview (max 160 chars) |
| Full Description | Text | Detail page description |
| Category | Select | SaaS Dashboard, Mobile App, Web App, Shopify, AI/ML, Brand, Landing Page |
| Thumbnail | Image | Card preview image |
| Images | Array<Image> | Detail page gallery with captions |
| Live URL | URL | Link to live site |
| Tech Stack | Tags | e.g., Figma, React, Supabase |
| Client Name | String | Client attribution |
| Client Review | Text | Testimonial on detail page |
| Featured | Boolean | Highlight on homepage |

### Client Review
| Field | Type | Description |
|-------|------|-------------|
| Client Name | String | Reviewer name |
| Client Role | String | Their title |
| Company | String | Their company |
| Review Text | Text | The testimonial |
| Rating | Number | 1-5 stars |
| Avatar | Image | Client photo |

### Site Settings (Singleton)
| Field | Type | Description |
|-------|------|-------------|
| Title | String | "Techtical Solution" |
| Tagline | String | Shown in hero |
| Description | Text | Hero subtext + SEO |
| Social Links | Object | LinkedIn, Dribbble, Behance, Fiverr |

---

## 🎨 Brand Tokens Used

- **Signal Green:** `#00E18E`
- **Dark BG:** `#0A0A0A`
- **Display Font:** Bricolage Grotesque
- **Serif Font:** Instrument Serif
- **Full token system** defined in `globals.css` `:root`

---

## ⚡ Performance Notes

- **ISR (Incremental Static Regeneration):** Pages revalidate every 60 seconds
- **Image optimization:** Sanity CDN handles resizing, quality, format
- **Lazy loading:** Detail images load lazily; thumbnails load eagerly
- **No client-side JS** except the filter bar (everything else is server-rendered)
