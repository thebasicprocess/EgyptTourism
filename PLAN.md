# Egypt Tourism Activities - POC Plan

## Project Overview
A proof of concept website for booking tourism activities in Egypt. The website showcases various activities with prices, durations, and includes a demo payment system.

## Tech Stack
- **Frontend**: Next.js 14 (React framework)
- **Styling**: Tailwind CSS
- **Payment**: Stripe (Test Mode)
- **State Management**: React Context
- **Deployment**: Vercel (recommended)

## Features

### Phase 1 - Core Features (POC)
- [x] Activity listings with images, prices, and durations
- [x] Activity detail pages
- [x] Booking form
- [x] Stripe payment integration (test mode)
- [x] Booking confirmation
- [x] Admin dashboard for booking management

### Phase 2 - Future Enhancements
- [ ] User authentication
- [ ] Email notifications
- [ ] Calendar availability
- [ ] Multi-language support (Arabic/English)
- [ ] Reviews and ratings
- [ ] Wishlist functionality

## Required Accounts & Tools

### 1. Stripe Account (Required for Payments)
- **Sign up**: https://dashboard.stripe.com/register
- **Test Mode**: Use test API keys for development
- **Test Cards**:
  - Success: `4242 4242 4242 4242`
  - Decline: `4000 0000 0000 0002`
- **Required Keys**:
  - `STRIPE_PUBLISHABLE_KEY` (starts with `pk_test_`)
  - `STRIPE_SECRET_KEY` (starts with `sk_test_`)

### 2. Booking Management Options

#### Option A: Built-in Dashboard (Included in POC)
- Simple admin interface at `/admin`
- View and manage bookings
- Update booking status

#### Option B: Third-party Tools (For Production)
- **Calendly**: https://calendly.com - For scheduling
- **Checkfront**: https://www.checkfront.com - Tour booking software
- **FareHarbor**: https://fareharbor.com - Activity booking platform
- **Rezdy**: https://www.rezdy.com - Tour operator software

### 3. Image Hosting (Production)
- **Cloudinary**: https://cloudinary.com
- **AWS S3**: https://aws.amazon.com/s3
- **Vercel Blob**: https://vercel.com/docs/storage/vercel-blob

### 4. Email Service (Future)
- **SendGrid**: https://sendgrid.com
- **Resend**: https://resend.com
- **Mailgun**: https://www.mailgun.com

### 5. Analytics (Recommended)
- **Google Analytics**: https://analytics.google.com
- **Vercel Analytics**: Built-in with Vercel
- **Plausible**: https://plausible.io (Privacy-focused)

## Environment Variables

```env
# Stripe (Required)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Admin Password (for demo)
ADMIN_PASSWORD=demo123
```

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Stripe keys

# Run development server
npm run dev

# Open http://localhost:3000
```

## Project Structure

```
/
├── app/
│   ├── page.tsx              # Homepage with activities
│   ├── activities/
│   │   └── [id]/
│   │       └── page.tsx      # Activity detail page
│   ├── booking/
│   │   └── page.tsx          # Booking form
│   ├── confirmation/
│   │   └── page.tsx          # Booking confirmation
│   ├── admin/
│   │   └── page.tsx          # Admin dashboard
│   └── api/
│       ├── bookings/
│       │   └── route.ts      # Booking API
│       └── create-payment/
│           └── route.ts      # Stripe payment API
├── components/
│   ├── ActivityCard.tsx
│   ├── BookingForm.tsx
│   ├── Header.tsx
│   └── Footer.tsx
├── lib/
│   ├── activities.ts         # Activity data
│   ├── stripe.ts             # Stripe config
│   └── types.ts              # TypeScript types
└── public/
    └── images/               # Activity images
```

## Demo Activities Included

1. **Pyramids of Giza Tour** - $75, 4 hours
2. **Nile River Cruise** - $120, 3 hours
3. **Luxor Temple Visit** - $95, 5 hours
4. **Red Sea Diving** - $150, 6 hours
5. **Cairo Food Tour** - $45, 3 hours
6. **Desert Safari Adventure** - $180, 8 hours

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

### Other Options
- Netlify
- AWS Amplify
- Railway

## Security Notes (For Production)

1. Never expose `STRIPE_SECRET_KEY` on client-side
2. Implement proper user authentication
3. Add rate limiting to APIs
4. Validate all user inputs
5. Use HTTPS in production
6. Implement CSRF protection

## Cost Estimates (Production)

| Service | Free Tier | Paid |
|---------|-----------|------|
| Vercel | 100GB bandwidth | $20/mo |
| Stripe | 2.9% + $0.30 per transaction | - |
| SendGrid | 100 emails/day | $15/mo |
| Cloudinary | 25GB storage | $89/mo |

## Support & Resources

- Next.js Docs: https://nextjs.org/docs
- Stripe Docs: https://stripe.com/docs
- Tailwind CSS: https://tailwindcss.com/docs
