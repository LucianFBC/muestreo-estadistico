# muestreo-estadistico

A professional fullstack web application for **statistical sample size calculation**, built with **Next.js 16 (App Router)** + **TypeScript**, deployable in one click to **Vercel**.

---

## Features

| Calculation Type | Formula |
|---|---|
| Mean — Infinite population | `n = (Z²σ²) / E²` |
| Mean — Finite population | `n = (Z²σ²N) / (E²(N−1) + Z²σ²)` |
| Proportion — Infinite | `n = (Z²pq) / E²` with p=0.5 default |
| Proportion — Finite | `n = (Z²pqN) / (E²(N−1) + Z²pq)` |
| Two Means (per group) | `n = ((Zα+Zβ)²(σ₁²+σ₂²)) / δ²` |
| Two Proportions (per group) | `n = ((Zα+Zβ)²(p₁q₁+p₂q₂)) / (p₁−p₂)²` |

**Adjustments** (all optional):
- Non-response rate: `n_adj = n / (1 − r)`
- Design effect (DEFF): `n_final = ⌈n_adj × DEFF⌉`

---

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript** (strict)
- **TailwindCSS v4**
- **Zod v4** — API-side validation
- **React Hook Form + @hookform/resolvers** — client-side form management

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                     # Main UI (tabbed)
│   ├── layout.tsx                   # Root layout + metadata
│   └── api/sample-size/
│       ├── mean/route.ts
│       ├── proportion/route.ts
│       ├── two-means/route.ts
│       └── two-proportions/route.ts
├── lib/
│   ├── statistics/
│   │   ├── mean.ts
│   │   ├── proportion.ts
│   │   ├── twoMeans.ts
│   │   ├── twoProportions.ts
│   │   └── adjustments.ts
│   └── zPresets.ts
├── schemas/
│   └── validation.ts
└── components/
    ├── ui.tsx
    └── forms/
        ├── MeanForm.tsx
        ├── ProportionForm.tsx
        ├── TwoMeansForm.tsx
        └── TwoProportionsForm.tsx
```

---

## Getting Started

```bash
npm install
npm run dev
```

> **Note for Windows Users:** If you experience `(os error 3)` related to Turbopack when running `npm run dev`, use the fallback webpack command instead:
> ```bash
> npm run dev:webp
> ```

Open http://localhost:3000.

---

## Recent Updates (v1.1)

- **Native PDF Export:** Added a clean print-to-PDF button on the results card that hides all UI elements except the math results.
- **Contextual Tooltips:** Added hovering tooltips `(?)` to complex form fields (like *Design Effect* and *Non-response Rate*) to guide users without cluttering the screen.
- **Stability:** Fallback script for Webpack (`dev:webp`) included in `package.json` to prevent Next.js 16 Turbopack crashes on Windows.

---

## API Contract

All endpoints accept POST with Content-Type: application/json.

### POST /api/sample-size/mean
Body: `{ Z, sigma, E, N?, nonResponseRate?, designEffect? }`

### POST /api/sample-size/proportion
Body: `{ Z, E, p?, N?, nonResponseRate?, designEffect? }`

### POST /api/sample-size/two-means
Body: `{ Z_alpha, Z_beta, sigma1, sigma2, delta, nonResponseRate?, designEffect? }`

### POST /api/sample-size/two-proportions
Body: `{ Z_alpha, Z_beta, p1, p2, nonResponseRate?, designEffect? }`

All responses include: `rawSampleSize`, `adjustedSampleSize`, `finalSampleSize`, `formulaUsed`, `details`.

---

## Deploy to Vercel

Push to GitHub and connect at https://vercel.com/new — no configuration needed.

---

## Validation Rules

| Field | Rule |
|---|---|
| E | > 0 |
| sigma / sigma1 / sigma2 | > 0 |
| p, p1, p2 | 0 < p < 1 |
| nonResponseRate | 0 ≤ r < 1 |
| designEffect | ≥ 1 |
| delta | ≠ 0 |
| N | positive integer |

