# RemoteRecruit – Features Page

Pixel-accurate implementation of the RemoteRecruit Features landing page from Figma, built with React and Tailwind CSS.

## Setup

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

## Stack

- React 19 + Vite 8
- Tailwind CSS 4
- Framer Motion (scroll animations)
- react-intersection-observer
- Poppins (Google Fonts)

## Design Source

Figma file: [test-task](https://www.figma.com/design/fH3X1JOlvM0zrIRPExmUS6/test-task?node-id=1-131)

Frame: `RemoteRecruit - Features` (node `1:131`)

## Project Structure

```
src/
├── assets/images.js       Asset path registry
├── components/
│   ├── layout/            Navbar, Footer
│   ├── sections/          Page sections matching Figma
│   └── ui/                Reusable UI primitives
├── data/content.js        Copy and feature lists
└── index.css              Design tokens
public/assets/             Exported Figma images
```

## Features

- Responsive layout (mobile, tablet, desktop)
- Scroll reveal animations with reduced-motion support
- Hover and transition states on interactive elements
- Common Questions section with Figma copy
- Scroll-to-top button
- Lazy-loaded images
- Semantic HTML and accessibility attributes

## Deployment

Deploy the `dist/` folder to Vercel or Netlify. Vite projects are auto-detected.

## Known Limitations

- Figma MCP Starter plan rate limits prevented exporting every composite mockup at 2x. Core assets are stored locally in `public/assets/`.
- FAQ and Smart Features intro use placeholder copy from the Figma design.
- Navbar collapses to a simplified layout on mobile (no hamburger in the Figma desktop frame).
