
````md
# GrowUpLinks

GrowUpLinks is a professional backlink and SEO outreach service website built for promoting guest posting, link insertions, SaaS backlinks, and strategic link-building solutions.

The website is designed as a clean, responsive, and conversion-focused landing page with supporting pages such as About, Services, Pricing, Contact, Privacy Policy, and Terms & Conditions.

---

## Live Website

Website URL: https://growuplinks.com

---

## Project Overview

GrowUpLinks helps brands, startups, SEO agencies, and businesses improve their online visibility through high-quality backlink strategies and niche-relevant placements.

The website includes:

- Professional landing page
- About Us page
- Services page
- Pricing page
- Contact page with WhatsApp enquiry support
- Privacy Policy page
- Terms & Conditions page
- Responsive design for desktop, tablet, and mobile
- Clean UI with modern animations and hover effects

---

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React Icons

---

## Brand Colors

| Purpose | Color |
|---|---|
| Buttons | `#00C853` |
| Hover Effect | `#00E676` |
| Headings | `#002B5B` |
| Background | `#F8FAFC` |
| Footer | `#001B3A` |

---

## Pages

| Page | Route |
|---|---|
| Home | `/` |
| About | `/about` |
| Services | `/services` |
| Pricing | `/pricing` |
| Contact | `/contact` |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms-conditions` |

---

## Features

- Clean and professional SEO agency landing page
- Responsive layout for all devices
- Smooth section animations
- Pricing cards for guest post packages
- WhatsApp-based contact form submission
- Footer social media links
- Legal pages included
- SPA routing support for Vercel deployment

---

## Project Structure

```txt
growuplinks/
│
├── public/
│   └── assets and public files
│
├── src/
│   ├── assets/
│   │   └── images and icons
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── ui/
│   │   └── cards/
│   │
│   ├── data/
│   │   └── content.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Pricing.jsx
│   │   ├── Contact.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   └── TermsConditions.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
└── README.md
````

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Go to the project folder:

```bash
cd growuplinks
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

## Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment

This project is configured for deployment on Vercel.

Recommended deployment flow:

1. Push code to GitHub
2. Import GitHub repository in Vercel
3. Set build command:

```bash
npm run build
```

4. Set output directory:

```txt
dist
```

5. Deploy the project

---

## Vercel SPA Routing

The project includes `vercel.json` to support React Router page refreshes.

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

This ensures direct routes like `/pricing`, `/contact`, and `/privacy-policy` work properly after deployment.

---

## Domain Setup

The domain `growuplinks.com` can be connected through Vercel custom domains.

Recommended setup:

* `growuplinks.com`
* `www.growuplinks.com`

DNS records should be updated from the domain provider dashboard as instructed by Vercel.

---

## Contact

GrowUpLinks
Email: [growuplinks@gmail.com](mailto:growuplinks@gmail.com)
Phone: +91 7092030496

---

## License

This project is developed for GrowUpLinks. All rights reserved.

```
```
