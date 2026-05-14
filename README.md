# AF PARFUM

Luxury inspired fragrance store — built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- FR / AR bilingual with full RTL support
- Product catalogue (Men & Women collections)
- Bundle offers with interactive fragrance picker
- Cart & favorites (persisted with Zustand)
- WhatsApp order flow with premium message format
- Cash-on-delivery checkout
- Mobile-first responsive design

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7** (build tool)
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Zustand** (state management)
- **Wouter** (routing)
- **Lucide React** + **React Icons**

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+

### Install & Run

```bash
# Install dependencies
npm install

# Start development server (opens on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/       # Shared UI components
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── product-card.tsx
│   ├── hero-section.tsx
│   └── ...
├── pages/            # Route pages
│   ├── home.tsx
│   ├── men.tsx
│   ├── women.tsx
│   ├── product.tsx
│   ├── cart.tsx
│   ├── checkout.tsx
│   ├── offers.tsx
│   ├── favorites.tsx
│   └── ...
├── lib/
│   ├── products.ts         # Product data
│   ├── cart-store.ts       # Zustand cart & wishlist
│   ├── language-context.tsx # FR/AR translations
│   └── utils.ts
├── App.tsx           # Routes
├── main.tsx          # Entry point
└── index.css         # Global styles & Tailwind
```

## Contact & Social

- WhatsApp: +212 710 618 485
- Instagram: [@af_p4rfum](https://instagram.com/af_p4rfum)
- Facebook: [AF PARFUM](https://www.facebook.com/share/1CpVqrER9K/)
