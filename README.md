# Egypt Tourism - Activity Booking POC

A professional proof of concept website for booking tourism activities in Egypt. This demo showcases a complete booking flow with activity listings, detailed pages, booking forms, and payment integration.

![Egypt Tourism](https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80)

## Features

- **Activity Listings**: Browse 6 curated Egypt activities with images, prices, and ratings
- **Detailed Activity Pages**: Full descriptions, highlights, inclusions, and booking info
- **Booking Flow**: Multi-step booking form with validation
- **Demo Payment**: Simulated Stripe payment integration
- **Admin Dashboard**: View and manage all bookings
- **Responsive Design**: Works on desktop, tablet, and mobile

## Demo Activities

1. **Pyramids of Giza Tour** - $75, 4 hours
2. **Luxury Nile River Cruise** - $120, 3 hours
3. **Luxor Temple & Valley of Kings** - $95, 5 hours
4. **Red Sea Diving Adventure** - $150, 6 hours
5. **Cairo Street Food Tour** - $45, 3 hours
6. **Sahara Desert Safari** - $180, 8 hours

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Payment**: Stripe (demo mode)

## Project Structure

```
egypt-tourism/
├── app/
│   ├── page.tsx                    # Homepage
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   ├── activities/[id]/page.tsx    # Activity detail
│   ├── booking/page.tsx            # Booking form
│   ├── confirmation/page.tsx       # Success page
│   ├── admin/page.tsx              # Admin dashboard
│   └── api/
│       ├── bookings/route.ts       # Bookings API
│       └── create-payment-intent/  # Payment API
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ActivityCard.tsx
│   └── PaymentForm.tsx
├── lib/
│   ├── activities.ts               # Activity data
│   ├── bookings.ts                 # Booking storage
│   ├── types.ts                    # TypeScript types
│   └── stripe.ts                   # Stripe config
├── PLAN.md                         # Detailed project plan
└── README.md                       # This file
```

## Demo Payment

Use these test card numbers:
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **Expiry**: Any future date (e.g., 12/28)
- **CVC**: Any 3 digits (e.g., 123)

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Activity listings |
| Activity | `/activities/[id]` | Activity details |
| Booking | `/booking?activity=[id]` | Booking form |
| Confirmation | `/confirmation` | Booking success |
| Admin | `/admin` | Booking management |

## Production Setup

For production deployment, you'll need:

### 1. Stripe Account
- Sign up at https://dashboard.stripe.com/register
- Get your API keys from the dashboard
- Add to environment variables:
  ```env
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
  STRIPE_SECRET_KEY=sk_live_...
  ```

### 2. Database (Optional)
Current demo uses in-memory storage. For production:
- PostgreSQL with Prisma
- MongoDB with Mongoose
- Supabase

### 3. Email Service (Optional)
- SendGrid
- Resend
- AWS SES

### 4. Image Hosting (Optional)
- Cloudinary
- AWS S3
- Vercel Blob

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Other Platforms
- Netlify
- AWS Amplify
- Railway
- Render

## Environment Variables

```env
# Required for real payments
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Future Enhancements

- [ ] User authentication
- [ ] Real Stripe integration
- [ ] Database persistence
- [ ] Email notifications
- [ ] Calendar availability
- [ ] Multi-language (Arabic/English)
- [ ] Reviews and ratings
- [ ] Wishlist functionality

## License

MIT License - Feel free to use for your own projects.

---

**Note**: This is a proof of concept demo. No real payments are processed.
