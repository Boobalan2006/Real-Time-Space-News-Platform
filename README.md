# 🚀 Aeroin Space Module

A modern, responsive **Space News Module** built for **Aeroin Space Research Technology** internship assessment. Fetches and displays the latest spaceflight news articles in a premium dark-themed UI.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Spaceflight News API v4**

## Features

- Responsive Navbar with mobile hamburger menu
- Reusable Card component with hover animations
- Server-side data fetching with ISR (5-minute revalidation)
- Loading spinner and error/empty state handling
- Responsive grid: 1 → 2 → 3 columns
- Dark space-themed UI with glassmorphism effects

## Project Structure

```
aeroin-space-module/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── error.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Card.tsx
│   └── Loader.tsx
├── lib/
│   └── fetchNews.ts
├── types/
│   └── article.ts
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

## API

Data source: [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/articles/)

## Push to GitHub

```bash
git init
git add .
git commit -m "feat: add Aeroin Space News Module with Next.js, TypeScript, and Tailwind CSS"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aeroin-space-module.git
git push -u origin main
```

## License

MIT © Aeroin Space Research Technology

# Real-Time-Space-News-Platform
