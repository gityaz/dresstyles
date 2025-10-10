# DresStyles - Elegant Abayas for the Modern Woman

A modern, elegant website for a modest clothing brand specializing in women's abayas. Built with Next.js 14, TypeScript, Tailwind CSS, and Shadcn/ui components.

## 🚀 Live Demo

Visit the live site: [https://gityaz.github.io/dresstyles](https://gityaz.github.io/dresstyles)

## ✨ Features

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

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide Icons
- **Forms**: React Hook Form + Zod validation
- **Font**: Inter + Playfair Display
- **Deployment**: GitHub Pages via GitHub Actions

## 📁 Project Structure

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

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/gityaz/dresstyles.git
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

### Building for Production

```bash
npm run build
```

The static site will be generated in the `out` directory.

## 📱 Responsive Design

- Mobile (320px - 768px)
- Tablet (768px - 1024px)
- Desktop (1024px+)

## 🎨 Customization

### Changing Products
Edit the products array in `/lib/constants.ts`

### Updating Colors
Modify the color palette in `/styles/arabic-themes.css`

### Adding Categories
Update the categories array in `/lib/constants.ts`

## 🚢 Deployment

The site is automatically deployed to GitHub Pages when you push to the main branch. The GitHub Actions workflow handles:

1. Building the static site
2. Uploading artifacts
3. Deploying to GitHub Pages

### Manual GitHub Pages Setup

1. Go to your repository settings
2. Navigate to Pages section
3. Under "Build and deployment", select "GitHub Actions"
4. The workflow will run automatically on push to main branch

## 📧 Contact Form

The contact form is configured to handle submissions via the API route at `/api/contact`. To enable email notifications:

1. Set up an email service (SendGrid, Resend, etc.)
2. Add environment variables
3. Update the API route with email sending logic

## 🔮 Future Enhancements

- Shopping cart functionality
- User authentication
- Payment gateway integration
- Order management system
- Inventory tracking
- Product reviews
- Admin dashboard
- Multi-language support (Arabic/English)

## 📸 Images

All product images are AI-generated using Google Gemini and are stored in `/public/images/placeholder/`.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary.

## 🌟 Acknowledgments

- Design inspired by modern Arabic aesthetics
- Built with love for modest fashion
- Powered by Next.js and the React ecosystem

---

**Developed with ❤️ for DresStyles**