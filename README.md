# Shree Kantha Jewellers Landing Page

A modern, responsive Next.js landing page for Olight jewelry, matching the design from the demo site.

## Features

- ✨ Modern, elegant design matching the original demo
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Beautiful hero section with image carousel
- 🎯 Rotating promotional banner
- 🧭 Sticky header with navigation
- ⚡ Fast and optimized with Next.js 14

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
olight/
├── app/
│   ├── layout.tsx      # Root layout with fonts
│   ├── page.tsx        # Main landing page
│   └── globals.css     # Global styles
├── components/
│   ├── PromotionalBanner.tsx  # Top promotional banner
│   ├── Header.tsx             # Navigation header
│   └── HeroSection.tsx        # Hero section with carousel
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Google Fonts** - Montserrat & Playfair Display

## Customization

- Update hero images in `components/HeroSection.tsx`
- Modify promotional messages in `components/PromotionalBanner.tsx`
- Adjust colors in `tailwind.config.ts`
- Edit navigation items in `components/Header.tsx`

## Build for Production

```bash
npm run build
npm start
```

## License

This project is created for demonstration purposes.

