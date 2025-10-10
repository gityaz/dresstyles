# DresStyles - Elegant Abayas for the Modern Woman

A modern, elegant website for a modest clothing brand specializing in women's abayas. Built with Next.js 14, TypeScript, Tailwind CSS, and Shadcn/ui components.

## Features

### Current Implementation (Static Website)

- **Homepage** with hero section, featured collections, and brand story
- **Gallery/Portfolio** page with category filtering and product modal views
- **About Us** page with company story, values, and timeline
- **Contact** page with inquiry form and business information
- **Modern UI** with smooth animations using Framer Motion
- **Arabic Design Elements** including patterns and calligraphy accents
- **Responsive Design** optimized for all devices
- **Product Showcase** with detailed product information modals

### Design Highlights

- Modern Arabic-inspired design theme
- Smooth surface UI with glass morphism effects
- Gold and charcoal color palette with rose and sage accents
- Islamic geometric patterns as decorative elements
- Elegant animations and micro-interactions
- Mobile-first responsive approach

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide Icons
- **Forms**: React Hook Form + Zod validation
- **Font**: Inter + Playfair Display

## Project Structure

```
dresstyles/
├── app/                    # Next.js app router pages
│   ├── gallery/           # Gallery/Portfolio page
│   ├── about/             # About Us page
│   ├── contact/           # Contact page
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/                # Shadcn UI components
│   ├── layout/            # Header, Footer, Navigation
│   ├── home/              # Homepage components
│   ├── gallery/           # Gallery components
│   └── shared/            # Shared components
├── lib/                   # Utilities and constants
├── styles/                # Global styles and themes
├── public/                # Static assets
└── config/                # Configuration files
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd dresstyles
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Future Enhancements (E-commerce Phase)

The website is built with future e-commerce capabilities in mind:

- Shopping cart functionality
- User authentication and accounts
- Payment gateway integration (Stripe/PayPal)
- Order management system
- Inventory tracking
- Wishlist functionality
- Product reviews and ratings
- Email notifications
- Admin dashboard

## Customization

### Adding Products

Edit the products array in `/lib/constants.ts` to add or modify products.

### Changing Colors

Update the color palette in:
- `/styles/arabic-themes.css` for CSS variables
- `/lib/constants.ts` for theme configuration

### Adding Categories

Modify the categories array in `/lib/constants.ts` to add new collections.

## Deployment

The project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with default Next.js settings

## Contact Integration

The contact form is set up to handle submissions through the API route at `/api/contact`. To enable email notifications:

1. Set up an email service (e.g., SendGrid, Resend)
2. Add environment variables for API keys
3. Update `/app/api/contact/route.ts` with email sending logic

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

Private - All rights reserved

## Support

For questions or support, contact: info@dresstyles.com

---

Built with ❤️ for modest fashion