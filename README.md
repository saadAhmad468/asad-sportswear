# ASAD SPORTSWEAR

Premium sportswear ecommerce frontend built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- Full ecommerce UI: shop, product details, cart, wishlist, checkout
- 32 mock products across gym wear, football, cricket, running, and more
- Search, filter, sort, quick view, and toast notifications
- Responsive design with dark athletic aesthetic
- API-ready architecture for future Node.js backend

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS 4
- Framer Motion
- React Router DOM
- Lucide React
- Context API state management

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Deploy to Netlify

### Option 1: Git Integration

1. Push this repo to GitHub
2. Connect the repository in [Netlify](https://netlify.com)
3. Build settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

### Option 2: Manual Deploy

```bash
npm run build
```

Drag and drop the `dist` folder to Netlify, or use the Netlify CLI:

```bash
npx netlify deploy --prod --dir=dist
```

SPA routing is configured via `netlify.toml` redirects.

## Project Structure

```
src/
  api/          # API client (ready for backend)
  components/   # Reusable UI components
  context/      # Cart, wishlist, auth, toast
  data/         # Mock product data
  hooks/        # Custom hooks
  layouts/      # Page layouts
  pages/        # Route pages
  routes/       # App routing
  utils/        # Helpers
```

## Future Backend Integration

Set `VITE_USE_MOCK=false` and `VITE_API_URL` in `.env` to switch from mock data to your Express API. See `src/api/` for endpoints.

## License

Private — ASAD SPORTSWEAR
