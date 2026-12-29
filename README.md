# The Calhoun Family Hub

A modern, responsive family web application connecting the Calhoun family across **South Carolina** (our heritage root), **Midwest**, **East**, **West**, and **South**.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide React**, styled directly from the Calhoun Family Shield palette (`#4B1C6F` Royal Purple, `#123985` Deep Royal Blue, `#C8A03F` Antique Gold, `#FAF7EE` Warm Parchment).

## Features

- **Home Page (`/`)**: Royal purple & blue hero banner featuring the Calhoun Family Shield, featured family updates with a "Read More" modal, chronological upcoming events with interactive RSVP & Add Event modals, filterable photo gallery with lightbox viewer, and five interactive regional branch cards.
- **Updates & News (`/updates`)**: Full news feed filterable by category and regional branch.
- **Family Events (`/events`)**: Full event calendar with category/branch filters, RSVP tracking, and an "Add Event" modal.
- **Photo Gallery (`/photos`)**: Responsive gallery with occasion and branch filter tabs plus keyboard-navigable lightbox.
- **Family Branches (`/branches`)**: Deep-dive explorer for South Carolina, Midwest, East, West, and South with branch stories, coordinators, traditions, updates, events, and photos.
- **Family Directory (`/directory`)**: Searchable contact directory filterable by regional branch.

## Project Structure

```text
public/
  images/
    calhoun-shield.png      # Calhoun Family Shield emblem
    gallery/                # Local gallery artwork/photos
src/
  app/
    icon.png                # Site favicon / app icon
    layout.tsx              # Root layout with Playfair Display & Inter fonts
    page.tsx                # Home page
    updates/page.tsx        # Updates & News sub-page
    events/page.tsx         # Family Events sub-page
    photos/page.tsx         # Photo Gallery sub-page
    branches/page.tsx       # Family Branches sub-page
    directory/page.tsx      # Family Directory sub-page
  components/               # Reusable UI sections, modals, Navbar, Footer
  data/                     # Structured mock data (swap for CMS/DB later)
    branches.ts
    directory.ts
    events.ts
    photos.ts
    updates.ts
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to GitHub & Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: The Calhoun Family Hub"
git branch -M main
git remote add origin https://github.com/<your-username>/the-calhoun-family-hub.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Sign in to [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New… → Project** and import your `the-calhoun-family-hub` repository.
3. Vercel automatically detects Next.js (`npm run build`, output `.next`). Click **Deploy**.
4. Once deployed, every push to `main` automatically builds and publishes updates.

## Verification Commands

```bash
npm run lint
npm run build
```
