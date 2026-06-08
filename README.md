# TechFinder · PC-Builder

A multilingual (6 languages) tech recommender that helps users choose **PCs, cameras, and laptops** based on budget, use case, and skill tier.

**Live:** [pcbuilder-three.vercel.app](https://pcbuilder-three.vercel.app)

## What it does

Pick a category, set your budget, choose what you'll use it for — the recommender returns a single, build-respecting recommendation card with order actions (WhatsApp, email, copy-to-clipboard) and links to relevant Israeli and worldwide retailers.

### Categories

- **PC** — full builds (CPU, GPU, RAM, storage, PSU, case) with budget-aware tiering and compatibility-aware part selection.
- **Camera** — bodies + lenses with mount-aware compatibility logic.
- **Laptop** — 14 laptops scored against budget + use case.

## Stack

- **Next.js 16** (App Router) on React 19
- **TypeScript**
- **Tailwind CSS 4**
- **shadcn/ui** + **base-ui** components
- **react-hook-form** + **zod** validation
- **lucide-react** icons
- Deployed on **Vercel**

## Highlights

- **6-language i18n** with RTL support (Hebrew, English, Russian, Arabic, French, Spanish).
- **Scoring-based recommender** — each candidate is scored against budget, use case, and tier; the highest-scoring build wins.
- **Whole-build order actions** — instead of per-part vendor chips, one click sends the full build to a retailer via WhatsApp/email.
- **Futuristic dark theme** — cyan/violet accents, grid background, glow effects.

## Local development

```bash
git clone https://github.com/dorhazan/PC-Builder.git
cd PC-Builder
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
PC-Builder/
├── app/                # Next.js App Router pages + layout
├── components/         # UI components (shadcn-based)
├── lib/                # Recommender logic, i18n, data sets
│   ├── recommender.ts        # PC builder scoring
│   ├── cameraRecommender.ts  # Camera + lens compatibility
│   ├── laptopRecommender.ts  # Laptop scoring
│   ├── data/                 # Parts catalog
│   └── i18n/                 # 6-language dictionaries
├── types/              # TypeScript definitions
└── public/             # Static assets
```

## Scripts

```bash
npm run dev      # Dev server (Next.js)
npm run build    # Production build
npm run start    # Run built app
npm run lint     # ESLint
```

---

Built by [Dor Hazan](https://github.com/dorhazan).
