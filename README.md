# Egypt Tourism

A minimal, elegant tourism booking website for Egypt. Built with Next.js 14 and Tailwind CSS.

![Egypt Tourism](https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80)

## Local Testing

Run the website locally with zero configuration:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

That's it! No API keys or environment variables required.

## Features

- **Minimal Design** - Clean, elegant UI with subtle animations
- **Activity Listings** - 6 curated Egypt experiences
- **Booking Flow** - Multi-step form with validation
- **Demo Payment** - Simulated payment (no real transactions)
- **Admin Dashboard** - View and manage bookings
- **Fully Responsive** - Works on all devices

## Demo Payment

Use test card: `4242 4242 4242 4242`
Expiry: Any future date (e.g., 12/28)
CVC: Any 3 digits (e.g., 123)

## Activities

| Activity | Price | Duration |
|----------|-------|----------|
| Pyramids of Giza Tour | $75 | 4 hours |
| Luxury Nile River Cruise | $120 | 3 hours |
| Luxor Temple & Valley of Kings | $95 | 5 hours |
| Red Sea Diving Adventure | $150 | 6 hours |
| Cairo Street Food Tour | $45 | 3 hours |
| Sahara Desert Safari | $180 | 8 hours |

## Pages

| Page | URL |
|------|-----|
| Home | `/` |
| Activity Detail | `/activities/[id]` |
| Booking | `/booking?activity=[id]` |
| Confirmation | `/confirmation` |
| Admin Dashboard | `/admin` |

## Tech Stack

- **Next.js 14** - App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React** - UI components

## Project Structure

```
app/
├── page.tsx           # Homepage
├── layout.tsx         # Root layout
├── globals.css        # Global styles
├── activities/        # Activity pages
├── booking/           # Booking form
├── confirmation/      # Success page
├── admin/             # Dashboard
└── api/               # API routes

components/
├── Header.tsx
├── Footer.tsx
├── ActivityCard.tsx
└── PaymentForm.tsx

lib/
├── activities.ts      # Activity data
├── bookings.ts        # In-memory storage
└── types.ts           # TypeScript types
```

## Deployment

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Node.js platform.

---

**Note**: This is a demo website. No real payments are processed.
