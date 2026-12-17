# Top Market

A responsive fashion ecommerce storefront concept built with Next.js. Top Market brings together promotional campaigns, product collections, fashion categories, brand highlights, and editorial content in one shopping-focused homepage.

## Features

- Responsive storefront layout for mobile, tablet, and desktop
- Promotional hero carousel with slide controls and campaign banners
- Product sections for featured items, new arrivals, and trending products
- Clothing, shoe, bag, and accessories category links
- Seasonal sale sections and brand highlights
- Product cards with prices, sale badges, ratings, and color swatches
- Shared navigation with desktop category menu and mobile navigation controls
- Store benefit information, newsletter form, and social links in the footer
- Dismissible recent-purchase notification

## Technology

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)

## Getting Started

### Requirements

- Node.js compatible with the installed Next.js version
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. Edit `app/page.tsx` and the components in `components/` to update the storefront.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
app/                 App Router page, layout, and global styles
components/          Storefront sections and shared interface components
components/shared/   Navigation, footer, menus, and purchase notification
public/              Local product, campaign, and brand images
```

The homepage is assembled from reusable sections in `components/`. The shared layout in `app/layout.tsx` provides the site navigation, footer, font, metadata, and recent-purchase notification.

## Project scope

This repository currently contains the storefront presentation and interface. Product content is defined in frontend components and images are served from `public/`. The current codebase does not include a commerce backend, product database, payment processing, or persistent cart and account flows.

## Deployment

The project can be deployed to a platform that supports Next.js, such as [Vercel](https://vercel.com/). Connect the repository and use the standard Next.js build and start commands.
